import * as progressRepo from './progress.repository';
import { z } from 'zod';

export const updateProgressSchema = z.object({
  lastPositionSeconds: z.number().min(0),
  isCompleted: z.boolean().optional().default(false),
});

export async function updateProgress(userId: number, videoId: number, data: { lastPositionSeconds: number; isCompleted: boolean }) {
  return progressRepo.upsertProgress(userId, videoId, data.lastPositionSeconds, data.isCompleted);
}

export async function getVideoProgress(userId: number, videoId: number) {
  return progressRepo.getVideoProgress(userId, videoId);
}

export async function getSubjectProgress(userId: number, subjectId: number) {
  return progressRepo.getSubjectProgress(userId, subjectId);
}
