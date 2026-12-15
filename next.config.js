/** @type {import('next').NextConfig} */
const { withSentryConfig } = require("@sentry/nextjs");

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "**.githubusercontent.com" },
      { protocol: "https", hostname: "**.github.com" },
      { protocol: "https", hostname: "**.amazonaws.com" },
    ],
  },
  async redirects() {
    return [
      // Old routes keep working.
      { source: "/certificate", destination: "/certificates", permanent: true },
      { source: "/payment", destination: "/#contact", permanent: false },
    ];
  },
};

module.exports = withSentryConfig(nextConfig, {
  // Set SENTRY_ORG / SENTRY_PROJECT to your own Sentry project; the defaults came with the template.
  org: process.env.SENTRY_ORG || "nixlab-technologies",
  project: process.env.SENTRY_PROJECT || "portfolio-nextjs",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: true,
});
