export type Role = "MANAGER" | "STORE_KEEPER";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  token: string;
}

const AUTH_KEY = "slooze_auth";

export function storeAuth(user: AuthUser): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

export function getStoredAuth(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function clearAuth(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_KEY);
}

/** Decode a mock token (base64 JSON payload) */
export function decodeToken(token: string): { role: Role; id: string } | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}
