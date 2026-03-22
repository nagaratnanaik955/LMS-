'use client';
import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useSidebarStore } from '../../../store/sidebarStore';

export default function SubjectRedirectPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const resolvedParams = use(params);
  const rawSubjectId = resolvedParams.subjectId;
  const subjectId = isNaN(Number(rawSubjectId)) ? rawSubjectId : parseInt(rawSubjectId, 10);
  const { tree, loading } = useSidebarStore();
  const router = useRouter();

  useEffect(() => {
    if (loading || !tree) return;

    // Find the first unlocked, uncompleted video, OR the first video if all completed
    let targetVideoId = null;
    let firstVideoId = null;

    for (const section of tree.sections) {
      for (const video of section.videos) {
        if (!firstVideoId) firstVideoId = video.id;
        
        // If it's not locked and not completed, it's our target to resume
        if (!video.locked && !video.isCompleted && targetVideoId === null) {
          targetVideoId = video.id;
        }
      }
    }

    const videoToNavigate = targetVideoId || firstVideoId;

    if (videoToNavigate) {
      router.replace(`/subjects/${subjectId}/video/${videoToNavigate}`);
    }
  }, [tree, loading, router, subjectId]);

  return null; // Layout spinner renders while redirecting
}
