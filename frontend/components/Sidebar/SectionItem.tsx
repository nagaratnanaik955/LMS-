import { useState } from 'react';
import Link from 'next/link';
import { SectionTree, VideoItem } from '../../store/sidebarStore';

export function SectionItem({
  section,
  subjectId,
  currentVideoId,
}: {
  section: SectionTree;
  subjectId: number | string;
  currentVideoId: number | null;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 text-left bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors font-medium text-slate-800"
      >
        <span className="truncate pr-4">{section.title}</span>
        <svg
          className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="mt-1 space-y-1">
          {section.videos.map((video) => (
            <VideoLink
              key={video.id}
              video={video}
              subjectId={subjectId}
              isActive={currentVideoId === video.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function VideoLink({
  video,
  subjectId,
  isActive,
}: {
  video: VideoItem;
  subjectId: number | string;
  isActive: boolean;
}) {
  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const content = (
    <div
      className={`flex flex-col p-3 rounded-lg transition-colors border-l-4 ${
        isActive
          ? 'bg-indigo-50 border-indigo-600 text-indigo-900'
          : 'bg-white border-transparent hover:bg-slate-50 text-slate-600'
      } ${video.locked ? 'opacity-60 grayscale' : ''}`}
    >
      <div className="flex items-start gap-3">
        {/* Icon based on state */}
        <div className="mt-0.5 shrink-0">
          {video.locked ? (
            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          ) : video.isCompleted ? (
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          ) : (
            <div className={`w-4 h-4 rounded-full border-2 ${isActive ? 'border-indigo-600' : 'border-slate-300'}`} />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium leading-snug ${video.locked ? 'text-slate-500' : isActive ? 'text-indigo-900' : 'text-slate-700'}`}>
            {video.title}
          </p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs text-slate-500">{formatDuration(video.durationSeconds)}</span>
            {video.lastPositionSeconds > 0 && !video.isCompleted && !video.locked && (
              <div className="flex-1 h-1 bg-slate-200 rounded-full overflow-hidden ml-2 max-w-[60px]">
                <div 
                  className="h-full bg-indigo-500" 
                  style={{ width: `${Math.min(100, (video.lastPositionSeconds / video.durationSeconds) * 100)}%` }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (video.locked) {
    return <div className="cursor-not-allowed mb-1">{content}</div>;
  }

  return (
    <Link href={`/subjects/${subjectId}/video/${video.id}`} className="block mb-1">
      {content}
    </Link>
  );
}
