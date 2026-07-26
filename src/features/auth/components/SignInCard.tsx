import { API_BASE } from '@/lib/api';
import { Button, Card, CardDescription, CardTitle } from '@/ui';

// The backend (allauth) owns the OAuth round-trip; each button hands off to its provider login
// route. LinkedIn rides on allauth's generic OpenID Connect provider.
const PROVIDERS = [
  { id: 'google', label: 'Continue with Google', href: '/accounts/google/login/' },
  { id: 'github', label: 'Continue with GitHub', href: '/accounts/github/login/' },
  { id: 'linkedin', label: 'Continue with LinkedIn', href: '/accounts/oidc/linkedin/login/' },
] as const;

export function SignInCard() {
  return (
    <Card>
      <CardTitle>Sign in to hirees</CardTitle>
      <CardDescription>Continue with a provider to manage your hosted page.</CardDescription>
      <div className="mt-5 flex flex-col gap-2">
        {PROVIDERS.map((provider) => (
          <Button key={provider.id} asChild variant="outline">
            <a href={`${API_BASE}${provider.href}`}>{provider.label}</a>
          </Button>
        ))}
      </div>
    </Card>
  );
}
