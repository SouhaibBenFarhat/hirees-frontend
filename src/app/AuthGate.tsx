import { useEffect, type ReactNode } from 'react';

import { API_BASE } from '@/lib/api';
import { useSession } from '@/features/auth/api/useSession';

/**
 * Gate the whole app on the backend session.
 *
 * The dashboard has no sign-in UI of its own: it asks the backend (GET /api/me) whether this
 * browser is signed in, and sends anyone who isn't to the backend's own /signin page. After
 * signing in there, the backend redirects back here (LOGIN_REDIRECT_URL). See docs/auth.md in
 * the backend repo.
 */
export function AuthGate({ children }: { children: ReactNode }) {
  const { data, isPending } = useSession();
  const authenticated = data?.authenticated ?? false;

  useEffect(() => {
    if (!isPending && !authenticated) {
      window.location.assign(`${API_BASE}/signin`);
    }
  }, [isPending, authenticated]);

  // Show a neutral holding state while checking, and while the redirect above is in flight.
  if (isPending || !authenticated) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-muted text-sm">Checking your session…</p>
      </div>
    );
  }

  return <>{children}</>;
}
