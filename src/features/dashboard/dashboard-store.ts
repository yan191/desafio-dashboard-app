import { create } from "zustand";

type DashboardStore = {
  isMenuOpen: boolean;
  toggleIsMenuOpen: () => void;
};

export const useDashboardStore = create<DashboardStore>((set) => ({
  isMenuOpen: false,
  toggleIsMenuOpen: () => set((state) => ({isMenuOpen: !state.isMenuOpen})),
}));
