import { create } from "zustand";

import type { User } from "@/features/auth/types";

/**
 * Estado de autenticação apenas para UX (cache). A sessão real é o cookie HttpOnly.
 */
type AuthStore = {
  user: User | null;
  hasHydrated: boolean;
  setUser: (user: User | null) => void;
  setHasHydrated: (value: boolean) => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  hasHydrated: false,
  setUser: (user) => set({ user }),
  setHasHydrated: (hasHydrated) => set({ hasHydrated }),
}));
