/**
 * Base URL of the hirees backend (portfolio-backend), which owns authentication.
 *
 * In production this must be the backend's **apex** host (`https://hirees.me`): the dashboard
 * runs on `app.hirees.me`, and `app.hirees.me → hirees.me` is same-site, so the backend's
 * session cookie rides along on credentialed requests (see docs/auth.md in the backend repo).
 * Override with VITE_API_BASE to point at a local backend (`http://localhost:8000`) in dev.
 */
export const API_BASE = import.meta.env.VITE_API_BASE ?? 'https://hirees.me';
