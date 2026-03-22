import * as videoRepo from './video.repository';
import { prisma } from '../../config/db';
import { getPrevNext, isVideoLocked } from '../../utils/ordering';

export async function getVideoWithMeta(videoId: number, userId: number) {
  const video = await videoRepo.findVideoById(videoId);
  if (!video) throw Object.assign(new Error('Video not found'), { status: 404 });

  const allVideos = await videoRepo.findVideosBySubject(video.subjectId);

  const completedProgress = await prisma.videoProgress.findMany({
    where: { userId, isCompleted: true, videoId: { in: allVideos.map((v) => v.id) } },
    select: { videoId: true },
  });
  const completedSet = new Set(completedProgress.map((p) => p.videoId));

  const locked = isVideoLocked(allVideos, videoId, completedSet);
  const { prevId, nextId } = getPrevNext(allVideos, videoId);

  return {
    ...video,
    locked,
    prevVideoId: prevId,
    nextVideoId: nextId,
  };
}
