import type {NextRequest} from 'next/server'
import {NextResponse} from 'next/server'

export function middleware(req: NextRequest) {
  console.log('Middleware running')

  console.log("Middleware executed for:", req.nextUrl.pathname);

  const authToken = req.cookies.get("authToken"); // Read token from cookies

  if (req.nextUrl.pathname.startsWith("/dashboard") && !authToken) {
    console.log("Unauthenticated! Redirecting to login...");
    return NextResponse.redirect(new URL("/", req.url));
  } else if ((req.nextUrl.pathname === "/" || req.nextUrl.pathname === "/signin") && authToken) {
    console.log("Already logged In...");
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

// Apply middleware only to /dashboard and its subpaths
export const config = {
  matcher: ["/:path*"],
};
