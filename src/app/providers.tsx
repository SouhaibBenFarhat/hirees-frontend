import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import { useState } from 'react';

import { createQueryClient } from '@/lib/query-client';

import { router } from './router';

/**
 * App shell: the data layer (TanStack Query) wraps the routing layer (TanStack Router).
 * The QueryClient is created once per mount via lazy `useState` so it survives re-renders
 * but isn't shared across mounts (or tests).
 */
export function App() {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
