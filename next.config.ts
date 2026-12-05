import type { NextConfig } from "next";
const csp = ["default-src 'self'", "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""), "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"].join("; ");
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Preserve previously shared URLs while keeping the previous project intact.
    const legacyProjectSlugs = ["pg-international-school", "apni-dhanno", "lifeops", "dynamic-premium-school-website"];
    return [
      { source: "/education", destination: "/about", permanent: false },
      ...legacyProjectSlugs.map(slug => ({
        source: "/projects/" + slug,
        destination: "https://portfolios-rho-rouge.vercel.app/projects/" + slug,
        permanent: false,
      })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
    ] }];
  },
};
export default config;
