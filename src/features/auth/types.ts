/**
 * Tipagens do domínio de autenticação (ISP: contratos pequenos e estáveis).
 */

export type UserRole = "admin" | "user";

export type User = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type AuthSessionPayload = {
  user: User | null;
};

/** Porta (DIP): a aplicação depende da abstração, não do mock nem do HTTP real. */
export type ExternalAuthLoginResult =
  | { ok: true; user: User }
  | { ok: false; message: string };

export interface IExternalAuthPort {
  login(credentials: LoginCredentials): Promise<ExternalAuthLoginResult>;
}
