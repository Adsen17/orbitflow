import { create } from 'zustand';

interface GravityState {
  isGravityActive: boolean;
  toggleGravity: () => void;
  setGravity: (active: boolean) => void;
}

export const useGravity = create<GravityState>((set) => ({
  isGravityActive: false,
  toggleGravity: () => set((state) => ({ isGravityActive: !state.isGravityActive })),
  setGravity: (active) => set({ isGravityActive: active }),
}));
