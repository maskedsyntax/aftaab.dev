import { Glyph } from "@/components/glyph";
import { socials } from "@/lib/site";

export function Support({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
      <p className="max-w-[34rem] text-pretty leading-relaxed text-soft">
        {children}
      </p>
      <a
        href={socials.kofi}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-sun px-6 py-3 font-medium text-[#18181b] transition-[filter] hover:brightness-110"
      >
        <Glyph name="kofi" className="h-5 w-5" />
        Buy me a coffee
      </a>
    </div>
  );
}
