'use client';

interface VideoProgressBarProps {
  currentTime: number;
  duration: number;
}

export function VideoProgressBar({ currentTime, duration }: VideoProgressBarProps) {
  const percentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="mt-4 flex items-center gap-4 text-sm font-medium text-slate-500">
      <span>{formatTime(currentTime)}</span>
      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-indigo-600 transition-all duration-300 ease-out" 
          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }} 
        />
      </div>
      <span>{formatTime(duration)}</span>
    </div>
  );
}
