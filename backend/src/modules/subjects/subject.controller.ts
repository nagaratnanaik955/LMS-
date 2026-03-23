import { Request, Response, NextFunction } from 'express';
import * as subjectService from './subject.service';

export async function getSubjects(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const subjects = await subjectService.getAllSubjects();
    res.json(subjects);
  } catch (err) {
    next(err);
  }
}

export async function getSubjectTree(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const subjectId = parseInt(req.params.id as string, 10);
    const userId = req.user!.id;
    const tree = await subjectService.getSubjectTree(subjectId, userId);
    res.json(tree);
  } catch (err) {
    next(err);
  }
}
