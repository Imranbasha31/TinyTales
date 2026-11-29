import type { NextConfig } from "next";
import { createRequire } from "module";
import path from "path";

const require = createRequire(path.join(process.cwd(), "package.json"));
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  webpack: (config) => {
    // Handle ESM modules that don't work well with webpack
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
    };

    // Ensure proper resolution of framer-motion and lucide-react
    config.resolve.alias = {
      ...config.resolve.alias,
      "framer-motion": require.resolve("framer-motion"),
      "lucide-react": require.resolve("lucide-react"),
    };

    return config;
  },

  // Security headers
  async headers() {
    const baseHeaders = [
      {
        key: "X-DNS-Prefetch-Control",
        value: "on",
      },
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "X-Frame-Options",
        value: "DENY",
      },
      {
        key: "X-XSS-Protection",
        value: "1; mode=block",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Permissions-Policy",
        value:
          'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.razorpay.com"), usb=(), magnetometer=(), accelerometer=(), gyroscope=()',
      },
      {
        key: "Cross-Origin-Opener-Policy",
        value: "same-origin",
      },
      {
        key: "X-Download-Options",
        value: "noopen",
      },
    ];

    if (isProd) {
      baseHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains; preload",
      });
    }

    const headerRules = [
      {
        source: "/:path*",
        headers: baseHeaders,
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, POST, PUT, PATCH, DELETE, OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "Content-Type, Authorization, X-Requested-With, X-CSRF-Token, X-Request-ID",
          },
          {
            key: "Access-Control-Allow-Credentials",
            value: "true",
          },
          {
            key: "Access-Control-Max-Age",
            value: "86400",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'none'; frame-ancestors 'none'",
          },
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, proxy-revalidate",
          },
        ],
      },
    ];

    // Never override /_next/static or /_next/image Cache-Control in dev,
    // otherwise browsers cache stale non-hashed dev chunks across edits.
    if (isProd) {
      headerRules.push(
        {
          source: "/_next/static/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
            {
              key: "Cross-Origin-Resource-Policy",
              value: "cross-origin",
            },
          ],
        },
        {
          source: "/_next/image/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
            {
              key: "Cross-Origin-Resource-Policy",
              value: "cross-origin",
            },
          ],
        }
      );
    }

    return headerRules;
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: isProd ? 31536000 : 60,
  },

  // Performance optimizations
  cacheComponents: true,
  partialPrefetching: true,

  // Cache-bust unhashed dev chunk URLs so browsers drop previously cached bundles
  ...(isProd ? {} : { deploymentId: "dev-minimal-2" }),

  // Compression
  compress: true,
};

export default nextConfig;
