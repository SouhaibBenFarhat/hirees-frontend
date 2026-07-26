import { useQuery } from '@tanstack/react-query';

import { API_BASE } from '@/lib/api';

/**
 * The backend session, from `GET /api/me`.
 *
 * Hand-typed for now — once the backend change ships, `pnpm gen:api` will add `/api/me` to the
 * generated spec and this can read `paths['/api/me']['get']…` instead.
 */
export interface Session {
  authenticated: boolean;
  email: string;
  display: string;
}

async function fetchSession(): Promise<Session> {
  const res = await fetch(`${API_BASE}/api/me`, { credentials: 'include' });
  // Any failure reads as "not signed in", so the gate sends the visitor to the backend /signin.
  if (!res.ok) return { authenticated: false, email: '', display: '' };
  return res.json();
}

export const sessionKey = ['session'] as const;

/** Whether this browser holds a signed-in backend session. Drives the AuthGate. */
export function useSession() {
  return useQuery({ queryKey: sessionKey, queryFn: fetchSession, staleTime: 60_000 });
}
