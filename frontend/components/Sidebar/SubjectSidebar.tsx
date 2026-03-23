'use client';
import { useSidebarStore } from '../../store/sidebarStore';
import { useVideoStore } from '../../store/videoStore';
import { SectionItem } from './SectionItem';

export function SubjectSidebar({ subjectId }: { subjectId: number | string }) {
  const { tree, loading, error } = useSidebarStore();
  const { currentVideoId } = useVideoStore();

  if (loading || !tree || error) {
    return (
      <div className="h-full flex flex-col pt-6 px-4">
        <div className="h-6 bg-slate-200 rounded animate-pulse mb-6 w-3/4" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const computeProgressInfo = () => {
    const allVideos = tree.sections.flatMap((s) => s.videos);
    const total = allVideos.length;
    const completed = allVideos.filter((v) => v.isCompleted).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  const { completed, total, percentage } = computeProgressInfo();

  return (
    <aside className="w-80 bg-white border-r border-slate-200 flex flex-col h-full z-10 shrink-0">
      <div className="p-5 border-b border-slate-200 bg-slate-50/50">
        <h2 className="font-bold text-slate-900 leading-tight mb-3">
          {tree.title}
        </h2>
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
            <span>{percentage}% Complete</span>
            <span>{completed}/{total} lessons</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 transition-all duration-500 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {tree.sections.map((section) => (
          <SectionItem
            key={section.id}
            section={section}
            subjectId={subjectId}
            currentVideoId={currentVideoId}
          />
        ))}
      </div>
    </aside>
  );
}
