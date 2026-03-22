import { Router } from 'express';
import * as subjectController from './subject.controller';
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();

router.get('/', authMiddleware, subjectController.getSubjects);
router.get('/:id/tree', authMiddleware, subjectController.getSubjectTree);

export default router;
