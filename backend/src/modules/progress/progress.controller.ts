import { Request, Response, NextFunction } from 'express';
import * as progressService from './progress.service';

export async function postVideoProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const videoId = parseInt(req.params.videoId as string, 10);
    const userId = req.user!.id;
    const parsed = progressService.updateProgressSchema.parse(req.body);
    const result = await progressService.updateProgress(userId, videoId, parsed);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getVideoProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const videoId = parseInt(req.params.videoId as string, 10);
    const userId = req.user!.id;
    const progress = await progressService.getVideoProgress(userId, videoId);
    res.json(progress ?? { lastPositionSeconds: 0, isCompleted: false });
  } catch (err) {
    next(err);
  }
}

export async function getSubjectProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const subjectId = parseInt(req.params.subjectId as string, 10);
    const userId = req.user!.id;
    const progress = await progressService.getSubjectProgress(userId, subjectId);
    res.json(progress);
  } catch (err) {
    next(err);
  }
}
