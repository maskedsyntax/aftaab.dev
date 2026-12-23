import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-host-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        wash: "rgb(var(--wash) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        soft: "rgb(var(--soft) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        sun: "rgb(var(--sun) / <alpha-value>)",
        // Names the /fun pages use
        foreground: "rgb(var(--ink) / <alpha-value>)",
        border: "rgb(var(--line) / <alpha-value>)",
        muted: {
          DEFAULT: "rgb(var(--wash) / <alpha-value>)",
          foreground: "rgb(var(--soft) / <alpha-value>)",
        },
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "rgb(var(--ink))",
            "--tw-prose-headings": "rgb(var(--ink))",
            "--tw-prose-links": "rgb(var(--ink))",
            "--tw-prose-bold": "rgb(var(--ink))",
            "--tw-prose-counters": "rgb(var(--soft))",
            "--tw-prose-bullets": "rgb(var(--soft))",
            "--tw-prose-hr": "rgb(var(--line))",
            "--tw-prose-quotes": "rgb(var(--soft))",
            "--tw-prose-quote-borders": "rgb(var(--sun))",
            "--tw-prose-code": "rgb(var(--ink))",
            "--tw-prose-pre-code": "rgb(var(--ink))",
            "--tw-prose-pre-bg": "rgb(var(--wash))",
            "--tw-prose-th-borders": "rgb(var(--line))",
            "--tw-prose-td-borders": "rgb(var(--line))",
            fontSize: "1.0625rem",
            lineHeight: "1.7",
            "h2, h3, h4": { fontWeight: "600", letterSpacing: "-0.015em" },
            h2: { fontSize: "1.375rem" },
            h3: { fontSize: "1.125rem" },
            strong: { fontWeight: "600" },
            blockquote: { fontStyle: "normal", quotes: "none" },
            a: { textUnderlineOffset: "0.2em", textDecorationColor: "rgb(var(--soft) / 0.5)" },
            code: { fontWeight: "400" },
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            pre: { borderRadius: "0.875rem", padding: "1.125rem 1.25rem" },
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
