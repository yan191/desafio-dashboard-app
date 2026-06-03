import { useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useAuthStore } from "@/features/auth/auth-store";
import { signInAction } from "@/features/auth/actions";
import type { LoginCredentials } from "@/features/auth/types";

export function useLogin() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setUser = useAuthStore((s) => s.setUser);

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const userRedirect = () => {
    const next = searchParams.get("from");
    const safeNext =
        next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
    router.push(safeNext);
    router.refresh();
  }

  const handleSubmit = useCallback(
    async (credentials: LoginCredentials) => {
        try {
            setFormError(null);
            setIsSubmitting(true);
            const result = await signInAction(credentials);

            if (!result.ok) {
                setFormError(result.error);
                return;
            }

            setUser(result.user);
            userRedirect();
        } finally {
            setIsSubmitting(false);
        }
        
    },
    [router, searchParams, setUser],
  );

  return { 
    handleSubmit,
    formError,
    isSubmitting,
  };
}