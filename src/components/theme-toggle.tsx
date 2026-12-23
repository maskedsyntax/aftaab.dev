"use client";

import { useTheme } from "next-themes";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

export function ThemeToggle() {
  const { setTheme } = useTheme();

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    const apply = () => {
      // next-themes applies the class in an effect, which is too late for the
      // view transition snapshot, so set it here as well.
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      setTheme(next);
    };

    const doc = document as ViewTransitionDocument;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || still) return apply();

    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    doc
      .startViewTransition(apply)
      .ready.then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 520,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="-mr-2.5 grid h-10 w-10 place-items-center rounded-full"
    >
      {/* A sun; in dark mode a second disc slides over it to leave a crescent. */}
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <mask id="eclipse">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="24" cy="0" r="8" fill="#000" className="eclipse-disc" />
        </mask>
        <circle cx="12" cy="12" r="8" className="fill-sun" mask="url(#eclipse)" />
      </svg>
    </button>
  );
}
