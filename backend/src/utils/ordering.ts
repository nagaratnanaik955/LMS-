export interface OrderedItem {
  id: number;
  orderIndex: number;
}

/**
 * Given a sorted list of items and a current item's ID,
 * returns the prev and next item IDs (or null).
 */
export function getPrevNext(items: OrderedItem[], currentId: number): { prevId: number | null; nextId: number | null } {
  const sorted = [...items].sort((a, b) => a.orderIndex - b.orderIndex);
  const idx = sorted.findIndex((item) => item.id === currentId);
  if (idx === -1) return { prevId: null, nextId: null };

  const prevId = idx > 0 ? sorted[idx - 1].id : null;
  const nextId = idx < sorted.length - 1 ? sorted[idx + 1].id : null;
  return { prevId, nextId };
}

/**
 * A video is locked if there is ANY previous video (in subject-wide order)
 * that is not completed by the user.
 */
export function isVideoLocked(
  allVideos: OrderedItem[],
  currentId: number,
  completedVideoIds: Set<number>
): boolean {
  const sorted = [...allVideos].sort((a, b) => a.orderIndex - b.orderIndex);
  const idx = sorted.findIndex((v) => v.id === currentId);
  if (idx <= 0) return false; // First video is never locked

  for (let i = 0; i < idx; i++) {
    if (!completedVideoIds.has(sorted[i].id)) return true;
  }
  return false;
}
