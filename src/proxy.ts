import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { authClient } from '@/lib/better-auth-clients';

export async function proxy(request: NextRequest) {
  const session = await authClient.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard'], // Specify the routes the middleware applies to
};
