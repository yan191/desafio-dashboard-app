import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { DashboardPageClient } from "@/features/dashboard/components/dashboard-page-client";
import { AUTH_SESSION_COOKIE } from "@/config/auth-session";
import { getUserByIdForSession } from "@/services/auth/mock-external-auth.service";

export default async function DashboardPage() {
  const jar = await cookies();
  const uid = jar.get(AUTH_SESSION_COOKIE)?.value;
  const user = uid ? getUserByIdForSession(uid) : null;

  if (!user) {
    redirect("/login");
  }

  return <DashboardPageClient initialUser={user} />;
}
