import { QueryClient } from '@tanstack/react-query';

/**
 * Build the app's QueryClient.
 *
 * Retries are off: a 404 (an expired or missing resource) is a real answer to act on, not a
 * blip worth three failed round-trips. Individual queries can opt back in where it makes sense.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, refetchOnWindowFocus: false, staleTime: 30_000 },
      mutations: { retry: false },
    },
  });
}
