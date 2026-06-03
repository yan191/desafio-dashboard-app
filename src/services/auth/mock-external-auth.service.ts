import "server-only";

import type {
  ExternalAuthLoginResult,
  IExternalAuthPort,
  LoginCredentials,
  User,
} from "@/features/auth/types";

type MockUserRecord = User & { password: string };

const MOCK_USER_TABLE: MockUserRecord[] = [
  {
    id: "usr_demo_1",
    email: "demo@example.com",
    name: "Usuário demonstração",
    role: "user",
    password: "demo1234",
  },
  {
    id: "usr_admin_1",
    email: "admin@example.com",
    name: "Administrador",
    role: "admin",
    password: "admin1234",
  },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function toPublicUser(record: MockUserRecord): User {
  const { password: _p, ...user } = record;
  return user;
}

/**
 * Simula uma API externa (REST). Somente servidor.
 */
export class MockExternalAuthService implements IExternalAuthPort {
  async login(credentials: LoginCredentials): Promise<ExternalAuthLoginResult> {
    await delay(450);

    const normalizedEmail = credentials.email.trim().toLowerCase();
    const row = MOCK_USER_TABLE.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === credentials.password,
    );

    if (!row) {
      return { ok: false, message: "E-mail ou senha incorretos." };
    }

    return { ok: true, user: toPublicUser(row) };
  }
}

export function getUserByIdForSession(userId: string): User | null {
  const row = MOCK_USER_TABLE.find((u) => u.id === userId);
  return row ? toPublicUser(row) : null;
}
