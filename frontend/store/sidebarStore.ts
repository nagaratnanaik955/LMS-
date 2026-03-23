'use client';
import { create } from 'zustand';
import { apiClient } from '../lib/apiClient';

export interface VideoTree {
  id: number;
  title: string;
  description: string | null;
  thumbnailUrl: string | null;
  sections: SectionTree[];
}

export interface SectionTree {
  id: number;
  title: string;
  orderIndex: number;
  videos: VideoItem[];
}

export interface VideoItem {
  id: number;
  title: string;
  durationSeconds: number;
  orderIndex: number;
  locked: boolean;
  isCompleted: boolean;
  lastPositionSeconds: number;
}

interface SidebarState {
  tree: VideoTree | null;
  loading: boolean;
  error: string | null;
  fetchTree: (subjectId: number | string) => Promise<void>;
  markVideoCompleted: (videoId: number) => void;
}

export const useSidebarStore = create<SidebarState>((set, get) => ({
  tree: null,
  loading: false,
  error: null,
  fetchTree: async (subjectId: number | string) => {
    set({ loading: true, error: null });

    if (isNaN(subjectId as any)) {
      setTimeout(() => {
        let displayTitle = 'Mocked Course Content';
        if (typeof subjectId === 'string') {
          displayTitle = subjectId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        }
        
        set({
          tree: {
            id: 999,
            title: displayTitle,
            description: 'This is a beautifully mocked course page to demonstrate the new UI. The backend database is currently down, so this mock data is being served!',
            thumbnailUrl: null,
            sections: [
              {
                id: 1,
                title: 'Getting Started',
                orderIndex: 1,
                videos: [
                  { id: 1, title: 'Welcome to the Course!', durationSeconds: 300, orderIndex: 1, locked: false, isCompleted: false, lastPositionSeconds: 0 },
                  { id: 2, title: 'Next Steps & Setup', durationSeconds: 450, orderIndex: 2, locked: false, isCompleted: false, lastPositionSeconds: 0 }
                ]
              }
            ]
          },
          loading: false
        });
      }, 600);
      return;
    }

    try {
      const { data } = await apiClient.get(`/subjects/${subjectId}/tree`);
      set({ tree: data, loading: false });
    } catch {
      set({ error: 'Failed to load subject', loading: false });
    }
  },
  markVideoCompleted: (videoId: number) => {
    const tree = get().tree;
    if (!tree) return;
    set({
      tree: {
        ...tree,
        sections: tree.sections.map((section) => ({
          ...section,
          videos: section.videos.map((video) =>
            video.id === videoId ? { ...video, isCompleted: true } : video
          ),
        })),
      },
    });
  },
}));
