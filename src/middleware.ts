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

  // Middleware should not run on the login page itself
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  // Define routes that require authentication
  const protectedRoutes = ['/admin'];
  
  const isProtectedRoute = protectedRoutes.some(p => pathname.startsWith(p));

  if (isProtectedRoute) {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error('JWT_SECRET is not set in environment variables. Cannot authenticate user.');
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }

    if (!token || !(await verifyToken(token, jwtSecret))) {
      // Redirect to login page if token is missing or invalid
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin/:path*'],
};
