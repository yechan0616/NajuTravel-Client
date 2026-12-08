import { NextResponse, type NextRequest } from 'next/server'

import { SESSION_COOKIE } from 'shared/lib/api/session'

export function proxy(request: NextRequest) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = '/sign-in'
  url.search = ''
  url.searchParams.set('next', `${request.nextUrl.pathname}${request.nextUrl.search}`)
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!sign-in|_next/|favicon.ico|robots.txt).*)'],
}
