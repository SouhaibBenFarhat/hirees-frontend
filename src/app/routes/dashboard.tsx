import { Link } from '@tanstack/react-router';

import { useSession } from '@/features/auth/api/useSession';
import { useHealth } from '@/features/health/api/useHealth';
import { Button, Card, CardDescription, CardTitle } from '@/ui';

export function DashboardPage() {
  const session = useSession();
  const health = useHealth();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-10">
        <p className="text-muted text-xs font-medium tracking-widest uppercase">hirees</p>
        <h1 className="text-ink mt-1 text-2xl font-semibold">Dashboard</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardTitle>Session</CardTitle>
          <CardDescription>
            {session.isPending
              ? 'Checking…'
              : session.data
                ? `Signed in as ${session.data.email}`
                : 'Not signed in.'}
          </CardDescription>
          {!session.isPending && !session.data && (
            <div className="mt-4">
              <Button asChild size="sm">
                <Link to="/signin">Sign in</Link>
              </Button>
            </div>
          )}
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
