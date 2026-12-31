import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy.
 *
 * `'unsafe-inline'` is present for scripts because Next's App Router emits inline
 * bootstrap scripts and the gtag snippet is inline too; removing it requires
 * nonce plumbing through middleware, which is a larger change than this pass.
 * The policy still constrains where scripts, connections, frames and form posts
 * may go, which is the part that limits damage from injected markup.
 *
 * Google endpoints are listed because analytics is loaded (after consent) from
 * googletagmanager.com and reports to google-analytics.com. Fonts are self-hosted
 * by `next/font`, so no external font origin is needed.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Six thin March articles were merged into three. Permanent redirects keep old links working.
  async redirects() {
    const to = (slugs: string[], dest: string) =>
      slugs.map((s) => ({ source: `/resources/${s}`, destination: `/resources/${dest}`, permanent: true }));
    return [
      ...to(["merchant-owned-commerce", "infrastructure-vs-marketplace", "neighborhood-demand"], "own-your-ordering-channel"),
      ...to(["orchestration-in-local-commerce", "local-commerce-stack"], "restaurant-ordering-stack"),
      // A restaurant's SMS program page lives only on the restaurant's own domain.
      {
        source: "/sms/restaurant-programs/pasta-and-pita-grill",
        destination: "https://pastaandpitagrill.com/en/sms/program",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
