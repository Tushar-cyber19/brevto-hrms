import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getUserRole } from "@/lib/auth/user";

const protectedMatchers = [
  "/dashboard/:path*",
  "/interns/:path*",
  "/offers/:path*",
  "/agreements/:path*",
  "/certificates/:path*",
  "/settings/:path*",
];

// Anything not under /login or other public auth routes should send unauthenticated users to /login.
const isPublicAuthRoute = (pathname: string) => {
  return pathname === "/login" || pathname.startsWith("/reset-password");
};

export async function middleware(req: NextRequest) {
  const url = req.nextUrl;

  if (protectedMatchers.some((m) => matchPath(m, url.pathname))) {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    console.log("[MIDDLEWARE] Path:", url.pathname);
    console.log("[MIDDLEWARE] User detected:", !!user, user?.email);
    console.log("[MIDDLEWARE] Cookies:", req.cookies.getAll().map(c => c.name));

    if (!user) {
      console.log("[MIDDLEWARE] No user - redirecting to login");
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

    const role = await getUserRole();
    console.log("[MIDDLEWARE] Role:", role);

    if (!role) {
      console.log("[MIDDLEWARE] No role - redirecting to login");
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

  }

  return NextResponse.next();
}

function matchPath(pattern: string, pathname: string) {
  if (pattern.endsWith("/:path*")) {
    const base = pattern.replace("/:path*", "");
    return pathname === base || pathname.startsWith(base + "/");
  }
  return pathname === pattern;
}

export const config = {
  // Next.js requires static strings/arrays; keep matcher static.
  matcher: [
    "/dashboard/:path*",
    "/interns/:path*",
    "/offers/:path*",
    "/agreements/:path*",
    "/certificates/:path*",
    "/settings/:path*",
  ],
};


