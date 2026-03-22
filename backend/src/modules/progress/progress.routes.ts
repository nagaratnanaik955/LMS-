import { Router } from 'express';
import * as progressController from './progress.controller';
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();

router.post('/videos/:videoId', authMiddleware, progressController.postVideoProgress);
router.get('/videos/:videoId', authMiddleware, progressController.getVideoProgress);
router.get('/subjects/:subjectId', authMiddleware, progressController.getSubjectProgress);

export default router;
