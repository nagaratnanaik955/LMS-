'use client';
import { useEffect, use } from 'react';
import { useSidebarStore } from '../../../store/sidebarStore';
import { SubjectSidebar } from '../../../components/Sidebar/SubjectSidebar';
import { Spinner } from '../../../components/common/Spinner';
import { Alert } from '../../../components/common/Alert';

export default function SubjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ subjectId: string }>;
}) {
  const resolvedParams = use(params);
  const rawSubjectId = resolvedParams.subjectId;
  const subjectId = isNaN(Number(rawSubjectId)) ? rawSubjectId : parseInt(rawSubjectId, 10);
  const { fetchTree, loading, error, tree } = useSidebarStore();

  useEffect(() => {
    fetchTree(subjectId);
  }, [subjectId, fetchTree]);

  if (error) {
    return (
      <div className="p-8">
        <Alert message={error} type="error" />
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden bg-slate-50">
      <SubjectSidebar subjectId={subjectId} />
      <main className="flex-1 overflow-y-auto relative">
        {loading && !tree ? (
          <div className="absolute inset-0 z-10 bg-slate-50/80 backdrop-blur-sm flex items-center justify-center">
             <Spinner className="w-12 h-12" />
          </div>
        ) : null}
        {children}
      </main>
    </div>
  );
}
