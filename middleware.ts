import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Add Razorpay script to HTML responses
  if (request.nextUrl.pathname.startsWith('/cart')) {
    response.headers.set('Content-Security-Policy', "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com;");
  }

  return response;
}

export const config = {
  matcher: ['/cart/:path*'],
};
