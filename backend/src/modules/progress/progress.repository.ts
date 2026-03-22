import { prisma } from '../../config/db';

export async function upsertProgress(userId: number, videoId: number, lastPositionSeconds: number, isCompleted: boolean) {
  const video = await prisma.video.findUnique({ where: { id: videoId }, select: { durationSeconds: true } });
  const maxPos = video?.durationSeconds ?? lastPositionSeconds;
  const cappedPosition = Math.min(lastPositionSeconds, maxPos);

  return prisma.videoProgress.upsert({
    where: { userId_videoId: { userId, videoId } },
    update: {
      lastPositionSeconds: cappedPosition,
      isCompleted: isCompleted || undefined,
    },
    create: {
      userId,
      videoId,
      lastPositionSeconds: cappedPosition,
      isCompleted,
    },
  });
}

export async function getVideoProgress(userId: number, videoId: number) {
  return prisma.videoProgress.findUnique({
    where: { userId_videoId: { userId, videoId } },
  });
}

export async function getSubjectProgress(userId: number, subjectId: number) {
  const videos = await prisma.video.findMany({
    where: { subjectId },
    select: { id: true },
  });
  const videoIds = videos.map((v) => v.id);
  const total = videoIds.length;

  const progressRecords = await prisma.videoProgress.findMany({
    where: { userId, videoId: { in: videoIds } },
  });
  const completed = progressRecords.filter((p) => p.isCompleted).length;
  const lastWatched = progressRecords.sort(
    (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()
  )[0] ?? null;

  return { total, completed, lastWatchedVideoId: lastWatched?.videoId ?? null };
}
