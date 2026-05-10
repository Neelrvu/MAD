import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppState {
  hasCompletedOnboarding: boolean;
  userPreferences: {
    genres: number[];
    languages: string[];
    moods: string[];
  };
  watchlist: number[]; // Array of movie IDs
  completeOnboarding: () => void;
  setUserPreferences: (prefs: Partial<AppState['userPreferences']>) => void;
  addToWatchlist: (movieId: number) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      hasCompletedOnboarding: false,
      userPreferences: {
        genres: [],
        languages: ['en'],
        moods: [],
      },
      watchlist: [],

      completeOnboarding: () => set({ hasCompletedOnboarding: true }),

      setUserPreferences: (prefs) =>
        set((state) => ({
          userPreferences: { ...state.userPreferences, ...prefs },
        })),

      addToWatchlist: (movieId) =>
        set((state) => ({
          watchlist: state.watchlist.includes(movieId)
            ? state.watchlist
            : [...state.watchlist, movieId],
        })),

      removeFromWatchlist: (movieId) =>
        set((state) => ({
          watchlist: state.watchlist.filter((id) => id !== movieId),
        })),

      isInWatchlist: (movieId) => get().watchlist.includes(movieId),
    }),
    {
      name: 'cinematch-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
