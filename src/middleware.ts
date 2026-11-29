import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { handlePreflight, applySecurityHeaders } from "@/lib/security-headers";
import { apiRateLimit, authRateLimit, strictRateLimit } from "@/lib/rate-limit";

// Initialize rate limiters
function getRateLimiter(path: string, method: string) {
  if (
    path.startsWith("/api/auth/") &&
    method === "POST" &&
    !path.startsWith("/api/auth/_log")
  ) {
    return authRateLimit;
  }
  if (path.startsWith("/api/admin/")) {
    return strictRateLimit;
  }
  if (path.startsWith("/api/") && !path.startsWith("/api/auth/")) {
    return apiRateLimit;
  }
  return null;
}

export default withAuth(
  async function middleware(req: NextRequest) {
    // Handle preflight requests
    const preflightResponse = handlePreflight(req);
    if (preflightResponse) {
      return applySecurityHeaders(preflightResponse, "api");
    }

    const path = req.nextUrl.pathname;
    const token = req.nextauth.token;

    // Apply rate limiting
    const rateLimiter = getRateLimiter(path, req.method);
    if (rateLimiter) {
      const rateLimitResponse = await rateLimiter(req);
      if (rateLimitResponse) {
        return applySecurityHeaders(rateLimitResponse, "api");
      }
    }

    // Admin route protection
    if (path.startsWith("/admin") && token?.role !== "admin") {
      const response = NextResponse.redirect(new URL("/", req.url));
      return applySecurityHeaders(response, "default");
    }

    // Protected routes requiring authentication
    if ((path.startsWith("/account") || path.startsWith("/checkout")) && !token) {
      const response = NextResponse.redirect(
        new URL(`/login?callbackUrl=${path}`, req.url)
      );
      return applySecurityHeaders(response, "default");
    }

    // Add security headers to response
    const response = NextResponse.next();
    applySecurityHeaders(
      response,
      path.startsWith("/api/") ? "api" : "default"
    );

    // One-time dev cache reset to clear previously cached immutable dev chunks
    if (
      process.env.NODE_ENV !== "production" &&
      req.method === "GET" &&
      !path.startsWith("/api/") &&
      req.headers.get("accept")?.includes("text/html") &&
      req.cookies.get("tt_dev_cache_v")?.value !== "2"
    ) {
      response.headers.set("Clear-Site-Data", '"cache"');
      response.cookies.set("tt_dev_cache_v", "2", {
        path: "/",
        sameSite: "lax",
      });
    }

    return response;
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname;

        if (path.startsWith("/admin")) {
          return token?.role === "admin";
        }

        if (path.startsWith("/account") || path.startsWith("/checkout")) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    "/admin/:path*",
    "/account/:path*",
    "/checkout/:path*",
    "/api/:path*",
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
