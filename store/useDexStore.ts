import { create } from 'zustand';

type DexState = {
  volume: number;
  voiceRate: number;
  voicePitch: number;
  shiny: boolean;
  selectedTypes: string[];
  toggleShiny: () => void;
  setVolume: (value: number) => void;
  toggleType: (type: string) => void;
};

export const useDexStore = create<DexState>((set) => ({
  volume: 0.9,
  voiceRate: 1,
  voicePitch: 0.9,
  shiny: false,
  selectedTypes: [],
  toggleShiny: () => set((state) => ({ shiny: !state.shiny })),
  setVolume: (volume) => set({ volume }),
  toggleType: (type) =>
    set((state) => ({
      selectedTypes: state.selectedTypes.includes(type)
        ? state.selectedTypes.filter((t) => t !== type)
        : [...state.selectedTypes, type]
    }))
}));
