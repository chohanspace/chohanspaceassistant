import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import * as jose from 'jose';

const AUTH_COOKIE_NAME = 'auth_token';

async function verifyToken(token: string, secret: string) {
  try {
    const secretKey = new TextEncoder().encode(secret);
    await jose.jwtVerify(token, secretKey);
    return true;
  } catch (error) {
    // This is expected if the token is invalid or expired
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  // If user tries to access login page, redirect to /admin, which handles auth state.
  if (pathname === '/admin/login') {
      url.pathname = '/admin';
      return NextResponse.redirect(url);
  }

  // The /admin page itself will handle showing the login UI or the dashboard,
  // so the middleware's primary job is to just let the request through.
  // We can keep the protected routes check if you plan to add other /admin sub-routes
  // that need protection without the UI logic.
  
  const protectedRoutes = ['/admin'];
  const isProtectedRoute = protectedRoutes.some(p => pathname.startsWith(p));

  if (isProtectedRoute) {
    // We don't need to redirect from the middleware anymore, 
    // because the /admin page handles both logged-in and logged-out states.
    // However, we could add logic here for other protected routes if needed.
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin/:path*'],
};
