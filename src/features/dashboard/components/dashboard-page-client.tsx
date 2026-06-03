"use client";

import type { User } from "@/features/auth/types";

type DashboardPageClientProps = {
  initialUser: User;
};

export function DashboardPageClient({ initialUser }: DashboardPageClientProps) {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col">
        <h1 className="text-xl font-semibold text-black">Bem-vindo, {initialUser.name}!</h1>
        <p className="text-gray-600">
          Seja bem-vindo ao sistema de gestão de chamados.
        </p>
    </div>
  );
}
