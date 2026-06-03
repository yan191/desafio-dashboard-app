"use server";

import { cookies } from "next/headers";

import { AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE } from "@/config/auth-session";
import type { LoginCredentials, User } from "@/features/auth/types";
import { MockExternalAuthService, getUserByIdForSession } from "@/services/auth/mock-external-auth.service";

const authService = new MockExternalAuthService();

export type SignInActionResult = { ok: true; user: User } | { ok: false; error: string };

/**
 * Autenticação e sessão no servidor (única camada que grava o cookie HttpOnly).
 */
export async function signInAction(credentials: LoginCredentials): Promise<SignInActionResult> {
  const result = await authService.login(credentials);
  if (!result.ok) {
    return { ok: false, error: result.message };
  }

  const jar = await cookies();
  jar.set(AUTH_SESSION_COOKIE, result.user.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: AUTH_SESSION_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });

  return { ok: true, user: result.user };
}

export async function signOutAction(): Promise<void> {
  const jar = await cookies();
  jar.set(AUTH_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function getSessionUserAction(): Promise<User | null> {
  const jar = await cookies();
  const uid = jar.get(AUTH_SESSION_COOKIE)?.value;
  return uid ? getUserByIdForSession(uid) : null;
}
