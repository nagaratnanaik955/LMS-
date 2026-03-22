import { prisma } from '../../config/db';

export async function findAllSubjects() {
  return prisma.subject.findMany({
    orderBy: { orderIndex: 'asc' },
  });
}

export async function findSubjectWithTree(subjectId: number, userId: number) {
  const subject = await prisma.subject.findUnique({
    where: { id: subjectId },
    include: {
      sections: {
        orderBy: { orderIndex: 'asc' },
        include: {
          videos: {
            orderBy: { orderIndex: 'asc' },
            select: {
              id: true,
              title: true,
              orderIndex: true,
              durationSeconds: true,
              youtubeUrl: true,
            },
          },
        },
      },
    },
  });
  if (!subject) return null;

  const allVideoIds = subject.sections.flatMap((s) => s.videos.map((v) => v.id));
  const progressRecords = await prisma.videoProgress.findMany({
    where: { userId, videoId: { in: allVideoIds } },
    select: { videoId: true, isCompleted: true, lastPositionSeconds: true },
  });
  const progressMap = new Map(progressRecords.map((p) => [p.videoId, p]));

  const allVideosOrdered = subject.sections
    .flatMap((s) => s.videos)
    .sort((a, b) => a.orderIndex - b.orderIndex);

  const completedSet = new Set(
    progressRecords.filter((p) => p.isCompleted).map((p) => p.videoId)
  );

  const treeWithStatus = {
    ...subject,
    sections: subject.sections.map((section) => ({
      ...section,
      videos: section.videos.map((video) => {
        const idx = allVideosOrdered.findIndex((v) => v.id === video.id);
        let locked = false;
        if (idx > 0) {
          for (let i = 0; i < idx; i++) {
            if (!completedSet.has(allVideosOrdered[i].id)) {
              locked = true;
              break;
            }
          }
        }
        const progress = progressMap.get(video.id);
        return {
          ...video,
          locked,
          isCompleted: progress?.isCompleted ?? false,
          lastPositionSeconds: progress?.lastPositionSeconds ?? 0,
        };
      }),
    })),
  };

  return treeWithStatus;
}
