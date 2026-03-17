import { auth } from '@/lib/auth';

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const path = req.nextUrl.pathname;

  const publicPaths = ['/', '/login', '/registro', '/buscar'];
  const isTaskerProfile = /^\/tasker\/[^/]+$/.test(path);
  const isPublic =
    publicPaths.some((p) => path === p || path.startsWith(p + '/')) || isTaskerProfile;

  if (isPublic && path !== '/login' && path !== '/registro') return;
  if (path === '/login' || path === '/registro') {
    if (isLoggedIn) {
      const role = req.auth?.user?.role as string | undefined;
      const dashboard =
        role === 'ADMIN'
          ? '/admin/dashboard'
          : role === 'TASKER'
          ? '/tasker/dashboard'
          : '/cliente/dashboard';
      return Response.redirect(new URL(dashboard, req.url));
    }
    return;
  }
  if (!isLoggedIn) {
    return Response.redirect(new URL('/login', req.url));
  }
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
