'use client';
import { create } from 'zustand';

interface VideoState {
  currentVideoId: number | null;
  subjectId: number | string | null;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  isCompleted: boolean;
  nextVideoId: number | null;
  prevVideoId: number | null;
  setVideo: (videoId: number, subjectId: number | string) => void;
  setCurrentTime: (t: number) => void;
  setDuration: (d: number) => void;
  setPlaying: (p: boolean) => void;
  setCompleted: (c: boolean) => void;
  setNav: (prevId: number | null, nextId: number | null) => void;
}

export const useVideoStore = create<VideoState>((set) => ({
  currentVideoId: null,
  subjectId: null,
  currentTime: 0,
  duration: 0,
  isPlaying: false,
  isCompleted: false,
  nextVideoId: null,
  prevVideoId: null,
  setVideo: (videoId, subjectId) => set({ currentVideoId: videoId, subjectId, isCompleted: false, currentTime: 0 }),
  setCurrentTime: (t) => set({ currentTime: t }),
  setDuration: (d) => set({ duration: d }),
  setPlaying: (p) => set({ isPlaying: p }),
  setCompleted: (c) => set({ isCompleted: c }),
  setNav: (prevId, nextId) => set({ prevVideoId: prevId, nextVideoId: nextId }),
}));
