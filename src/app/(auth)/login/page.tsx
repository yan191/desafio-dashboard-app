import { Suspense } from "react";
import type { Metadata } from "next";

import { LoginPageClient } from "@/features/auth/components/login-page-client";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Autenticação de demonstração",
};

function LoginFallback() {
  return (
    <div className="flex min-h-[100vh] w-full items-center justify-center px-4">
      <div className="text-sm text-zinc-500">Carregando…</div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginPageClient />
    </Suspense>
  );
}
