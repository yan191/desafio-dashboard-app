"use client";

import { DashboardLogo } from "@/components/dashboard-logo";
import { LoginFormView } from "@/features/auth/components/login-form-view";
import { useLogin } from "@/hooks/use-login";

/**
 * Orquestra login: navegação + store, separado da UI (SRP).
 */
export function LoginPageClient() {
  const { formError, isSubmitting, handleSubmit } = useLogin();

  return (
    <div className="flex min-h-[100vh] w-full flex-col items-center sm:justify-center bg-linear-to-br from-black to-gray-600 sm:px-4 sm:py-10 justify-end">
      <DashboardLogo className="my-10" />
      <LoginFormView formError={formError} isSubmitting={isSubmitting} onSubmit={handleSubmit} />
    </div>
  );
}
