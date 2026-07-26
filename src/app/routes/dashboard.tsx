import { API_BASE } from '@/lib/api';
import { useSession } from '@/features/auth/api/useSession';
import { useHealth } from '@/features/health/api/useHealth';
import { Button, Card, CardDescription, CardTitle } from '@/ui';

export function DashboardPage() {
  // AuthGate guarantees an authenticated session by the time this renders.
  const session = useSession();
  const health = useHealth();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-10 flex items-center justify-between gap-4">
        <div>
          <p className="text-muted text-xs font-medium tracking-widest uppercase">hirees</p>
          <h1 className="text-ink mt-1 text-2xl font-semibold">Dashboard</h1>
        </div>
        <Button asChild variant="outline" size="sm">
          {/* Sign-out is the backend's — a full-page navigation, not a fetch. */}
          <a href={`${API_BASE}/accounts/logout/`}>Sign out</a>
        </Button>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardTitle>Account</CardTitle>
          <CardDescription>
            Signed in as {session.data?.display || session.data?.email || 'your account'}.
          </CardDescription>
        </Card>

        <Card>
          <CardTitle>Backend</CardTitle>
          <CardDescription>
            {health.isPending
              ? 'Pinging…'
              : health.isError
                ? 'Unreachable'
                : `Status: ${health.data?.status ?? 'ok'}`}
          </CardDescription>
        </Card>
      </div>
    </main>
  );
}
