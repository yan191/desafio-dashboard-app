/**
 * Configuração de sessão (cookie) — usada pelo proxy, server actions e páginas.
 */

export const AUTH_SESSION_COOKIE = "dr_auth_uid";

/** Segundos — alinhado a sessões típicas; ajuste quando integrar SSO real. */
export const AUTH_SESSION_MAX_AGE = 60 * 60 * 24 * 7;
