"use client";

import { useEffect } from "react";

import { getSessionUserAction } from "@/features/auth/actions";
import { useAuthStore } from "@/features/auth/auth-store";

/**
 * Sincroniza o store com a sessão real (cookie HttpOnly invisível no cliente).
 */
export function AuthStoreHydration() {
  const setUser = useAuthStore((s) => s.setUser);
  const setHasHydrated = useAuthStore((s) => s.setHasHydrated);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const user = await getSessionUserAction();
      if (!cancelled) {
        setUser(user);
        setHasHydrated(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [setUser, setHasHydrated]);

  return null;
}
