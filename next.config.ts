import type { NextConfig } from "next";

/** Posts taken down in December 2026; their links go to the post list. */
const removedPosts = [
  "the-bridge-between-pixels-and-code",
  "the-importance-of-typography-on-the-web",
  "building-with-nextjs-and-react-native",
  "the-aesthetics-of-performance",
  "mobile-first-design-in-a-desktop-world",
  "why-full-stack-developers-need-design-systems",
  "minimalism-in-saas-design",
  "the-future-of-ai-in-frontend-development",
  "designing-for-the-developer-experience",
  "crafting-meaningful-animations",
];

const nextConfig: NextConfig = {
  /**
   * Do not bundle markdown-it (Turbopack/webpack transforms break its parser;
   * runtime errors like `isSpace is not defined`). Node resolves the real CJS build.
   */
  serverExternalPackages: ["markdown-it"],
  devIndicators: {
    appIsrStatus: false,
  },
  /** The site is one page plus the blog; older routes land on their section. */
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/apps", destination: "/#apps", permanent: true },
      { source: "/projects", destination: "/#apps", permanent: true },
      { source: "/projects/:slug", destination: "/#apps", permanent: true },
      ...removedPosts.map((slug) => ({
        source: `/blog/${slug}`,
        destination: "/blog",
        permanent: true,
      })),
    ];
  },
  /** Reduces dev rebuild thrash (webpack fallback only; default dev uses Turbopack). */
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        aggregateTimeout: 200,
        ignored: ["**/node_modules/**", "**/.git/**"],
      };
    }
    return config;
  },
};

export default nextConfig;
