import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';

import { DashboardPage } from './routes/dashboard';
import { SignInPage } from './routes/signin';

// Code-based routing (no file-based codegen step). Add a page by writing its component under
// routes/ and registering a child route here.
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardPage,
});

const signinRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signin',
  component: SignInPage,
});

const routeTree = rootRoute.addChildren([indexRoute, signinRoute]);

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
});

// Register the router instance so <Link>, useNavigate, etc. are fully type-safe app-wide.
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
