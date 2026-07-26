/**
 * Base URL of the hirees backend API (portfolio-backend).
 *
 * Override with VITE_API_BASE to point at a local backend — the deployed backend's CORS
 * allowlist is production-only, so it can't be reached from localhost.
 */
export const API_BASE =
  import.meta.env.VITE_API_BASE ?? 'https://portfolio-backend-2huw.onrender.com';
