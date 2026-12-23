import { siteName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1120px] px-6 pb-10 pt-24 text-sm text-soft">
      <p>
        © {new Date().getFullYear()} {siteName}
      </p>
    </footer>
  );
}
