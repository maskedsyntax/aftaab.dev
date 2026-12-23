"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const home = usePathname() === "/";

  return (
    <header className="sticky top-0 z-10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center gap-5 px-6 text-[15px] text-soft sm:gap-7">
        {/* The home page already opens with the name. */}
        {!home && (
          <Link href="/" className="font-medium text-ink">
            Aftaab<span className="hidden sm:inline"> Siddiqui</span>
          </Link>
        )}
        <nav
          aria-label="Main"
          className={`flex items-center gap-5 sm:gap-7 ${home ? "" : "ml-auto"}`}
        >
          <Link href="/#apps" className="nav-link">
            Apps
          </Link>
          <Link href="/#saas" className="nav-link hidden md:block">
            SaaS
          </Link>
          <Link href="/#ml" className="nav-link hidden md:block">
            ML
          </Link>
          <Link href="/#open-source" className="nav-link hidden md:block">
            Open source
          </Link>
          <Link href="/blog" className="nav-link">
            Writing
          </Link>
          <Link href="/#contact" className="nav-link">
            Contact
          </Link>
        </nav>
        <div className={home ? "ml-auto" : ""}>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
