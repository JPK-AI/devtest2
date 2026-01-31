import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

/**
 * Next.js Configuration
 *
 * @see https://nextjs.org/docs/app/api-reference/next-config-js
 */
const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Image optimization configuration
  images: {
    // Add allowed domains for external images
    remotePatterns: [
      // Example:
      // {
      //   protocol: "https",
      //   hostname: "example.com",
      // },
    ],
  },

  // Experimental features (uncomment as needed)
  // experimental: {
  //   typedRoutes: true,
  // },

  // Redirects and rewrites (add as needed)
  // async redirects() {
  //   return [];
  // },
  // async rewrites() {
  //   return [];
  // },
};

export default withNextIntl(nextConfig);
