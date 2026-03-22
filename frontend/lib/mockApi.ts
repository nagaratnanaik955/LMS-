import MockAdapter from 'axios-mock-adapter';
import { apiClient } from './apiClient';

const mock = new MockAdapter(apiClient, { delayResponse: 500 });

let user = null;
let videosProgress: Record<string, { lastPositionSeconds: number, isCompleted: boolean }> = {};

mock.onPost('/auth/login').reply(200, {
  accessToken: 'mock-token',
});

mock.onPost('/auth/register').reply(201, {
  user: { id: 1, email: 'demo@lms.com', name: 'Demo User' },
});

mock.onPost('/auth/logout').reply(200, { message: 'Logged out' });

mock.onGet('/auth/me').reply(() => {
  return [200, { user: { id: 1, email: 'demo@lms.com', name: 'Demo User' } }];
});

const subjects = [
  {
    id: 1,
    title: 'JavaScript Fundamentals',
    description: 'Master the core concepts of JavaScript from variables to async programming.',
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png',
  },
  {
    id: 2,
    title: 'React.js Essentials',
    description: 'Build modern user interfaces with React, hooks, and component patterns.',
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png',
  }
];

const videosData = [
  { id: 1, sectionId: 1, subjectId: 1, title: 'What is JavaScript?', description: 'Introduction to JavaScript and its role in web development.', youtubeUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk', durationSeconds: 393, orderIndex: 1 },
  { id: 2, sectionId: 1, subjectId: 1, title: 'Variables & Data Types', description: 'Learn about var, let, const and JavaScript data types.', youtubeUrl: 'https://www.youtube.com/watch?v=9emXNzqCKyg', durationSeconds: 430, orderIndex: 2 },
  { id: 3, sectionId: 2, subjectId: 1, title: 'Functions in JavaScript', description: 'Function declarations, expressions and arrow functions.', youtubeUrl: 'https://www.youtube.com/watch?v=xUI5Tsl2JpY', durationSeconds: 360, orderIndex: 3 },
  { id: 4, sectionId: 2, subjectId: 1, title: 'Scope & Closures', description: 'Understanding scope chains and closures.', youtubeUrl: 'https://www.youtube.com/watch?v=3a0I8ICR1Vg', durationSeconds: 480, orderIndex: 4 },
  { id: 5, sectionId: 3, subjectId: 1, title: 'Promises & Async/Await', description: 'Modern asynchronous JavaScript with promises.', youtubeUrl: 'https://www.youtube.com/watch?v=PoRJizFvM7s', durationSeconds: 540, orderIndex: 5 },
  { id: 6, sectionId: 4, subjectId: 2, title: 'Introduction to React', description: 'What is React and why use it.', youtubeUrl: 'https://www.youtube.com/watch?v=Tn6-PIqc4UM', durationSeconds: 480, orderIndex: 1 },
  { id: 7, sectionId: 4, subjectId: 2, title: 'JSX & Components', description: 'Understanding JSX syntax and creating components.', youtubeUrl: 'https://www.youtube.com/watch?v=7fPXI_MnBOY', durationSeconds: 390, orderIndex: 2 },
  { id: 8, sectionId: 5, subjectId: 2, title: 'useState & useEffect', description: 'React state management and side effects.', youtubeUrl: 'https://www.youtube.com/watch?v=O6P86uwfdR0', durationSeconds: 510, orderIndex: 3 },
];

const sectionsData = [
  { id: 1, subjectId: 1, title: 'Getting Started', orderIndex: 1 },
  { id: 2, subjectId: 1, title: 'Functions & Scope', orderIndex: 2 },
  { id: 3, subjectId: 1, title: 'Async JavaScript', orderIndex: 3 },
  { id: 4, subjectId: 2, title: 'React Basics', orderIndex: 1 },
  { id: 5, subjectId: 2, title: 'React Hooks', orderIndex: 2 },
];

mock.onGet('/subjects').reply(200, subjects);

mock.onGet(/\/subjects\/\d+\/tree/).reply((config) => {
  const subjectId = parseInt(config.url?.match(/\/subjects\/(\d+)\/tree/)?.[1] || '0', 10);
  const subj = subjects.find(s => s.id === subjectId);
  const secs = sectionsData.filter(s => s.subjectId === subjectId).sort((a,b)=>a.orderIndex - b.orderIndex);
  
  let previousCompleted = true; // First video is always unlocked

  const populatedSections = secs.map(sec => {
    const vids = videosData.filter(v => v.sectionId === sec.id).sort((a,b)=>a.orderIndex - b.orderIndex);
    const populatedVids = vids.map(v => {
      const prog = videosProgress[`u1-v${v.id}`];
      const isCompleted = prog?.isCompleted || false;
      const locked = !previousCompleted;
      previousCompleted = isCompleted;
      return { ...v, locked, isCompleted, lastPositionSeconds: prog?.lastPositionSeconds || 0 };
    });
    return { ...sec, videos: populatedVids };
  });

  return [200, { ...subj, sections: populatedSections }];
});

mock.onGet(/\/videos\/\d+/).reply((config) => {
  const videoId = parseInt(config.url?.match(/\/videos\/(\d+)/)?.[1] || '0', 10);
  const v = videosData.find(v => v.id === videoId);
  
  const subjVideos = videosData.filter(x => x.subjectId === v?.subjectId).sort((a,b)=>a.orderIndex - b.orderIndex);
  const vIndex = subjVideos.findIndex(x => x.id === videoId);
  const prevVideoId = vIndex > 0 ? subjVideos[vIndex - 1].id : null;
  const nextVideoId = vIndex < subjVideos.length - 1 ? subjVideos[vIndex + 1].id : null;

  return [200, { ...v, prevVideoId, nextVideoId, locked: false }];
});

mock.onGet(/\/progress\/subjects\/\d+/).reply((config) => {
  const subjectId = parseInt(config.url?.match(/\/progress\/subjects\/(\d+)/)?.[1] || '0', 10);
  const total = videosData.filter(v => v.subjectId === subjectId).length;
  let completed = 0;
  
  videosData.filter(v => v.subjectId === subjectId).forEach(v => {
    if (videosProgress[`u1-v${v.id}`]?.isCompleted) completed++;
  });
  
  return [200, { total, completed, lastWatchedVideoId: null }];
});

mock.onGet(/\/progress\/videos\/\d+/).reply((config) => {
  const videoId = parseInt(config.url?.match(/\/progress\/videos\/(\d+)/)?.[1] || '0', 10);
  const prog = videosProgress[`u1-v${videoId}`];
  return [200, prog || { lastPositionSeconds: 0, isCompleted: false }];
});

mock.onPost(/\/progress\/videos\/\d+/).reply((config) => {
  const videoId = parseInt(config.url?.match(/\/progress\/videos\/(\d+)/)?.[1] || '0', 10);
  const data = JSON.parse(config.data);
  const existing = videosProgress[`u1-v${videoId}`];
  
  videosProgress[`u1-v${videoId}`] = {
    lastPositionSeconds: data.lastPositionSeconds,
    isCompleted: data.isCompleted || existing?.isCompleted || false
  };
  return [200, videosProgress[`u1-v${videoId}`]];
});

export default mock;
