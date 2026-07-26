import { useQuery } from '@tanstack/react-query';

import { API_BASE } from '@/lib/api';

/**
 * The signed-in user. Shaped by hand: allauth's headless endpoints aren't part of the DRF
 * OpenAPI spec, so they aren't in the generated `api-types`.
 */
export interface SessionUser {
  id: number;
  email: string;
  display?: string;
}

async function fetchSession(): Promise<SessionUser | null> {
  const res = await fetch(`${API_BASE}/_allauth/browser/v1/auth/session`, {
    credentials: 'include',
  });
  // allauth answers 401 when there's no session — signed out, not an error.
  if (res.status === 401 || res.status === 404) return null;
  if (!res.ok) throw new Error('session request failed');
  const body = (await res.json()) as { data?: { user?: SessionUser } };
  return body.data?.user ?? null;
}

export const sessionKey = ['session'] as const;

/** Current session; `data` is `null` when signed out. */
export function useSession() {
  return useQuery({ queryKey: sessionKey, queryFn: fetchSession });
}
