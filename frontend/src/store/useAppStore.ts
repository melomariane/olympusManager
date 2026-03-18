import { create } from 'zustand';

interface AppState {
  globalManagerFilter: string;
  setGlobalManagerFilter: (manager: string) => void;
  // Can add global toast, sidebar state, active modal, etc.
}

export const useAppStore = create<AppState>((set) => ({
  globalManagerFilter: "all",
  setGlobalManagerFilter: (manager) => set({ globalManagerFilter: manager }),
}));
