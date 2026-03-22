import { apiClient } from './apiClient';

let timer: ReturnType<typeof setTimeout> | null = null;

export function sendProgress(videoId: number, lastPositionSeconds: number, isCompleted = false) {
  if (timer) clearTimeout(timer);
  timer = setTimeout(async () => {
    try {
      await apiClient.post(`/progress/videos/${videoId}`, { lastPositionSeconds, isCompleted });
    } catch (e) {
      // silently fail – offline scenario
    }
  }, 3000); // debounce 3 seconds
}

export function sendProgressImmediate(videoId: number, lastPositionSeconds: number, isCompleted: boolean) {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  return apiClient.post(`/progress/videos/${videoId}`, { lastPositionSeconds, isCompleted });
}
