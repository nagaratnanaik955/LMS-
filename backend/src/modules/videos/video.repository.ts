import { prisma } from '../../config/db';

export async function findVideoById(videoId: number) {
  return prisma.video.findUnique({
    where: { id: videoId },
    include: { section: true },
  });
}

export async function findVideosBySubject(subjectId: number) {
  return prisma.video.findMany({
    where: { subjectId },
    orderBy: { orderIndex: 'asc' },
    select: { id: true, orderIndex: true },
  });
}
