'use client';
import React, { useEffect, useRef, useState } from 'react';
import YouTube, { YouTubePlayer, YouTubeEvent } from 'react-youtube';

interface VideoPlayerProps {
  videoId: string; // YouTube Video ID
  startPositionSeconds: number;
  onProgress: (currentTimeSeconds: number) => void;
  onCompleted: () => void;
}

export function VideoPlayer({
  videoId,
  startPositionSeconds,
  onProgress,
  onCompleted,
}: VideoPlayerProps) {
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = setInterval(async () => {
        if (playerRef.current) {
          const currentTime = await playerRef.current.getCurrentTime();
          onProgress(currentTime);
        }
      }, 1000); // Trigger progress every second when playing
    } else {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPlaying, onProgress]);

  const handleReady = (event: YouTubeEvent) => {
    playerRef.current = event.target;
  };

  const handleStateChange = (event: YouTubeEvent) => {
    // PlayerState.PLAYING = 1
    // PlayerState.PAUSED = 2
    // PlayerState.ENDED = 0
    if (event.data === YouTube.PlayerState.PLAYING) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
      // Fire a final progress event on pause to ensure exact tracking
      if (event.data === YouTube.PlayerState.PAUSED) {
        (async () => {
          const t = await event.target.getCurrentTime();
          onProgress(t as number);
        })();
      }
    }

    if (event.data === YouTube.PlayerState.ENDED) {
      onCompleted();
    }
  };

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      start: Math.floor(startPositionSeconds),
      rel: 0,
      modestbranding: 1,
    },
  };

  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-xl ring-1 ring-slate-200">
      <div className="absolute inset-0">
        <YouTube
          videoId={videoId}
          opts={opts}
          onReady={handleReady}
          onStateChange={handleStateChange}
          iframeClassName="w-full h-full border-0 absolute top-0 left-0"
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
