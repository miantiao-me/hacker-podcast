import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export const config = {
  matcher: ['/', '/sitemap.xml'],
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  if (request.headers.has('RSC') || (pathname === '/' && searchParams.has('page'))) {
    return NextResponse.next()
  }

  const response = NextResponse.next()

  if (pathname === '/') {
    response.headers.set(
      'Cloudflare-CDN-Cache-Control',
      'public, max-age=1800, stale-while-revalidate=86400, stale-if-error=604800',
    )
  }
  else if (pathname === '/sitemap.xml') {
    response.headers.set(
      'Cloudflare-CDN-Cache-Control',
      'public, max-age=86400, stale-while-revalidate=86400, stale-if-error=604800',
    )
  }

  return response
}
