import * as subjectRepo from './subject.repository';

export async function getAllSubjects() {
  return subjectRepo.findAllSubjects();
}

export async function getSubjectTree(subjectId: number, userId: number) {
  const tree = await subjectRepo.findSubjectWithTree(subjectId, userId);
  if (!tree) throw Object.assign(new Error('Subject not found'), { status: 404 });
  return tree;
}
