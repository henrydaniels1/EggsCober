import { NextRequest, NextResponse } from 'next/server'

export async function updateSession(request: NextRequest) {
  // Create response
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // Preserve existing cookies by copying them to the response
  const cookieHeader = request.headers.get('cookie')
  if (cookieHeader) {
    response.headers.set('cookie', cookieHeader)
  }

  return response
}
