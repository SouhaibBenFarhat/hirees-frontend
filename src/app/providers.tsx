import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import { useState } from 'react';

import { createQueryClient } from '@/lib/query-client';

import { AuthGate } from './AuthGate';
import { router } from './router';

/**
 * App shell: the data layer (TanStack Query) wraps the auth gate, which wraps the router. The
 * gate runs before any route mounts, so the dashboard only renders for a signed-in visitor —
 * everyone else is redirected to the backend's sign-in (see AuthGate).
 */
export function App() {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthGate>
        <RouterProvider router={router} />
      </AuthGate>
    </QueryClientProvider>
  );
}
