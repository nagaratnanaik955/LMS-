'use client';
import { useEffect, useState, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '../../../../../lib/apiClient';
import { sendProgress, sendProgressImmediate } from '../../../../../lib/progress';
import { useVideoStore } from '../../../../../store/videoStore';
import { useSidebarStore } from '../../../../../store/sidebarStore';
import { VideoPlayer } from '../../../../../components/Video/VideoPlayer';
import { VideoMeta } from '../../../../../components/Video/VideoMeta';
import { VideoProgressBar } from '../../../../../components/Video/VideoProgressBar';
import { Spinner } from '../../../../../components/common/Spinner';
import { Alert } from '../../../../../components/common/Alert';
import { Button } from '../../../../../components/common/Button';

interface VideoData {
  id: number;
  title: string;
  description: string;
  youtubeUrl: string;
  durationSeconds: number;
  locked: boolean;
  prevVideoId: number | null;
  nextVideoId: number | null;
}

export default function VideoPage({ params }: { params: Promise<{ subjectId: string; videoId: string }> }) {
  const resolvedParams = use(params);
  const rawSubjectId = resolvedParams.subjectId;
  const rawVideoId = resolvedParams.videoId;
  
  const subjectId = isNaN(Number(rawSubjectId)) ? rawSubjectId : parseInt(rawSubjectId, 10);
  const videoId = parseInt(rawVideoId, 10);
  const router = useRouter();

  const [video, setVideoData] = useState<VideoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [startPos, setStartPos] = useState(0);

  const { setVideo, setCurrentTime, currentTime, setDuration, duration, setCompleted, isCompleted, setNav } = useVideoStore();
  const markSidebarCompleted = useSidebarStore((s) => s.markVideoCompleted);
  
  // Track previous timestamp to avoid spamming the same time
  const lastTimeRef = useRef(-1);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        
        if (isNaN(Number(subjectId)) || subjectId === 999) {
          setTimeout(() => {
            if (!mounted) return;
            
            let youtubeUrl = 'https://www.youtube.com/watch?v=W6NZfCO5SIk'; // Default JS
            let courseName = 'Welcome to the Course!';
            
            if (typeof subjectId === 'string') {
              if (subjectId.includes('python')) {
                 youtubeUrl = 'https://www.youtube.com/watch?v=kqtD5dpn9C8'; // Python for Beginners
                 courseName = 'Welcome to Python!';
              } else if (subjectId.includes('react')) {
                 youtubeUrl = 'https://www.youtube.com/watch?v=SqcY0GlETPk'; // React Tutorial
                 courseName = 'Welcome to React!';
              } else if (subjectId.includes('java')) {
                 youtubeUrl = 'https://www.youtube.com/watch?v=eIrMbAQSU34'; // Java Tutorial
                 courseName = 'Welcome to Java!';
              } else if (subjectId.includes('html')) {
                 youtubeUrl = 'https://www.youtube.com/watch?v=pQN-pnXPaVg'; // HTML Crash Course
                 courseName = 'Welcome to HTML!';
              } else if (subjectId.includes('ai')) {
                 youtubeUrl = 'https://www.youtube.com/watch?v=JMUxmLyrhSk'; // AI Tutorial
                 courseName = 'Welcome to AI!';
              }
            }

            const mockVideo = {
              id: videoId,
              title: videoId === 1 ? courseName : 'Detailed Setup Guide',
              description: 'This is a beautifully mocked video rendering seamlessly without a backend connection!',
              youtubeUrl: youtubeUrl,
              durationSeconds: videoId === 1 ? 300 : 450,
              locked: false,
              prevVideoId: videoId === 1 ? null : 1,
              nextVideoId: videoId === 1 ? 2 : null,
            };
            setVideoData(mockVideo);
            setVideo(videoId, subjectId as any);
            setDuration(mockVideo.durationSeconds);
            setNav(mockVideo.prevVideoId, mockVideo.nextVideoId);
            setLoading(false);
          }, 500);
          return;
        }

        // Parallel fetch for video metadata and our progress
        const [metaRes, progRes] = await Promise.all([
          apiClient.get(`/videos/${videoId}`),
          apiClient.get(`/progress/videos/${videoId}`)
        ]);

        if (!mounted) return;

        const vData = metaRes.data;
        const pData = progRes.data;

        setVideoData(vData);
        setVideo(videoId, subjectId);
        setDuration(vData.durationSeconds);
        setNav(vData.prevVideoId, vData.nextVideoId);
        
        if (pData) {
          // If already completed previously, ensure UI reflects it immediately
          if (pData.isCompleted) {
            setCompleted(true);
            markSidebarCompleted(videoId);
            setStartPos(0); // Optional: start from beginning if already finished
          } else {
             // Resume a bit earlier so user catches up
            setStartPos(Math.max(0, pData.lastPositionSeconds - 3));
          }
        }
      } catch (err: any) {
        if (!mounted) return;
        setError(err.response?.data?.error || 'Failed to load video');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchData();

    return () => { mounted = false; };
  }, [videoId, subjectId, setVideo, setDuration, setNav, setCompleted, markSidebarCompleted]);

  // Extract ID from full youtube URL helper
  const extractYoutubeId = (url: string) => {
    const run = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return run ? run[1] : '';
  };

  const handleProgress = (timeSecs: number) => {
    // Only update state if time actually changed by > 1s (rounding avoids micro-updates)
    const rounded = Math.floor(timeSecs);
    if (rounded !== lastTimeRef.current) {
      lastTimeRef.current = rounded;
      setCurrentTime(rounded);
      if (!isCompleted) {
        sendProgress(videoId, rounded, false);
      }
    }
  };

  const handleCompleted = async () => {
    if (isCompleted) return; // Prevent double trigger
    
    setCompleted(true);
    markSidebarCompleted(videoId);
    
    try {
      await sendProgressImmediate(videoId, Math.floor(duration || currentTime), true);
    } catch {
      // Offline completion handled if network fails
    }

    if (video?.nextVideoId) {
       router.push(`/subjects/${subjectId}/video/${video.nextVideoId}`);
    }
  };

  if (loading) {
    return <div className="p-8 flex justify-center mt-20"><Spinner className="w-12 h-12" /></div>;
  }

  if (error) {
    return <div className="p-8"><Alert message={error} type="error" /></div>;
  }

  if (!video) return null;

  if (video.locked) {
    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-2xl shadow-sm text-center border border-slate-200">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Video Locked</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            You must complete all earlier videos in this subject before you can watch this one.
          </p>
          <Button onClick={() => router.push(`/subjects/${subjectId}`)}>
            Go back to Course Outline
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto">
      <VideoPlayer
        videoId={extractYoutubeId(video.youtubeUrl)}
        startPositionSeconds={startPos}
        onProgress={handleProgress}
        onCompleted={handleCompleted}
      />
      <VideoProgressBar currentTime={currentTime} duration={duration} />
      <VideoMeta
        title={video.title}
        description={video.description}
        subjectId={subjectId}
        prevVideoId={video.prevVideoId}
        nextVideoId={video.nextVideoId}
        isCompleted={isCompleted}
      />
    </div>
  );
}
