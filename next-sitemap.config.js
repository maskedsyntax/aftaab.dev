const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

function slugifyTitle(title) {
  return title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "");
}

const FREQ_BY_PREFIX = [
  ["/blog/", "monthly", 0.7],
  ["/blog", "weekly", 0.6],
  ["/fun/", "yearly", 0.4],
  ["/fun", "yearly", 0.4],
];

function pickFreqPriority(loc) {
  for (const [prefix, freq, priority] of FREQ_BY_PREFIX) {
    if (loc === prefix || loc.startsWith(prefix)) return { freq, priority };
  }
  return { freq: "monthly", priority: 0.5 };
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://aftaab.dev",
  generateRobotsTxt: false,
  changefreq: "monthly",
  priority: 0.6,
  exclude: [
    "*/opengraph-image",
    "*/opengraph-image*",
    "*/twitter-image",
    "*/twitter-image*",
    "/_next/*",
    "/api/*",
  ],
  additionalPaths: async () => {
    const paths = [];

    // Blog posts
    const dir = path.join(process.cwd(), "content");
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data } = matter(raw);
      const loc = `/blog/${slugifyTitle(data.title)}`;
      paths.push({
        loc,
        changefreq: "monthly",
        priority: 0.7,
        lastmod: data.date
          ? new Date(data.date.split("-").reverse().join("-")).toISOString()
          : new Date().toISOString(),
      });
    }

    return paths;
  },
  transform: async (config, loc) => {
    const isHome = loc === "/";
    if (isHome) {
      return {
        loc,
        changefreq: "weekly",
        priority: 1.0,
        lastmod: new Date().toISOString(),
      };
    }
    const { freq, priority } = pickFreqPriority(loc);
    return {
      loc,
      changefreq: freq,
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};
