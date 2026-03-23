import { Request, Response, NextFunction } from 'express';
import * as videoService from './video.service';

export async function getVideo(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const videoId = parseInt(req.params.id as string, 10);
    const userId = req.user!.id;
    const video = await videoService.getVideoWithMeta(videoId, userId);
    res.json(video);
  } catch (err) {
    next(err);
  }
}
