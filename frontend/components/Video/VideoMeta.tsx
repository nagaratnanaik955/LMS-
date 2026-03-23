'use client';
import { useRouter } from 'next/navigation';
import { Button } from '../common/Button';

interface VideoMetaProps {
  title: string;
  description: string;
  subjectId: number | string;
  prevVideoId: number | null;
  nextVideoId: number | null;
  isCompleted: boolean;
}

export function VideoMeta({
  title,
  description,
  subjectId,
  prevVideoId,
  nextVideoId,
  isCompleted,
}: VideoMetaProps) {
  const router = useRouter();

  return (
    <div className="mt-8 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            {isCompleted && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                Completed
              </span>
            )}
          </div>
          <p className="text-slate-600 leading-relaxed max-w-3xl pt-2 border-t border-slate-100">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 shrink-0">
          <div className="flex gap-3">
            <Button
              variant="outline"
              disabled={!prevVideoId}
              onClick={() => router.push(`/subjects/${subjectId}/video/${prevVideoId}`)}
            >
              ← Previous
            </Button>
            <Button
              variant="primary"
              disabled={!nextVideoId}
              onClick={() => router.push(`/subjects/${subjectId}/video/${nextVideoId}`)}
            >
              Next Lesson →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
