import type { NextRequest } from "next/server";

const isProd = process.env.NODE_ENV === "production";

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: https: blob:",
  "connect-src 'self' https://api.razorpay.com https://checkout.razorpay.com https://api.cloudinary.com",
  "frame-src 'self' https://checkout.razorpay.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
];

// Security headers configuration
export const securityHeaders: Record<string, string> = {
  "Content-Security-Policy": cspDirectives.join("; "),
  ...(isProd
    ? {
        "Strict-Transport-Security":
          "max-age=31536000; includeSubDomains; preload",
      }
    : {}),
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": [
    "camera=()",
    "microphone=()",
    "geolocation=()",
    'payment=(self "https://checkout.razorpay.com")',
    "usb=()",
    "magnetometer=()",
    "accelerometer=()",
    "gyroscope=()",
  ].join(", "),
  "Cross-Origin-Opener-Policy": "same-origin",
  "X-DNS-Prefetch-Control": "on",
  "X-Download-Options": "noopen",
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

// Headers for API routes (more restrictive)
export const apiSecurityHeaders: Record<string, string> = {
  ...securityHeaders,
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  "Access-Control-Allow-Origin":
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Requested-With",
  "Access-Control-Allow-Credentials": "true",
  "Access-Control-Max-Age": "86400",
};

// Headers for static assets (production)
export const staticAssetHeaders: Record<string, string> = {
  "Cache-Control": isProd
    ? "public, max-age=31536000, immutable"
    : "no-store, must-revalidate",
  "Cross-Origin-Resource-Policy": "cross-origin",
};

// Headers for image optimization
export const imageHeaders: Record<string, string> = {
  "Cache-Control": isProd
    ? "public, max-age=31536000, immutable"
    : "no-store, must-revalidate",
  "Cross-Origin-Resource-Policy": "cross-origin",
  "Content-Security-Policy": "default-src 'none'; img-src 'self' data: https:;",
};

// Apply security headers to response
export function applySecurityHeaders<T extends Response>(
  response: T,
  type: "default" | "api" | "static" | "image" = "default"
): T {
  const headers =
    type === "api"
      ? apiSecurityHeaders
      : type === "static"
        ? staticAssetHeaders
        : type === "image"
          ? imageHeaders
          : securityHeaders;

  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

// Middleware to add security headers
export function addSecurityHeadersMiddleware(
  _request: Request,
  type: "default" | "api" | "static" | "image" = "default"
): Response {
  const response = new Response(null, { status: 200 });
  return applySecurityHeaders(response, type);
}

// Generate CSP nonce for inline scripts
export function generateCSPNonce(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join(
    ""
  );
}

// Generate CSP with nonce for inline scripts
export function generateCSPWithNonce(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'unsafe-eval' https://checkout.razorpay.com https://cdn.jsdelivr.net`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://api.razorpay.com https://checkout.razorpay.com https://api.cloudinary.com",
    "frame-src 'self' https://checkout.razorpay.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isProd ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}

// CORS configuration
export const corsConfig = {
  origin: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "X-CSRF-Token",
    "X-Request-ID",
  ],
  credentials: true,
  maxAge: 86400,
};

// CORS headers for preflight requests
export function corsHeaders(
  request: Request | NextRequest
): Record<string, string> {
  const origin = request.headers.get("origin");
  const allowedOrigin = corsConfig.origin;

  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": corsConfig.methods.join(", "),
    "Access-Control-Allow-Headers": corsConfig.allowedHeaders.join(", "),
    "Access-Control-Allow-Credentials": corsConfig.credentials.toString(),
    "Access-Control-Max-Age": corsConfig.maxAge.toString(),
  };

  if (origin && (origin === allowedOrigin || allowedOrigin === "*")) {
    headers["Access-Control-Allow-Origin"] = origin;
  } else if (allowedOrigin === "*") {
    headers["Access-Control-Allow-Origin"] = "*";
  }

  return headers;
}

// Handle preflight OPTIONS requests
export function handlePreflight(
  request: Request | NextRequest
): Response | null {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(request),
    });
  }
  return null;
}
