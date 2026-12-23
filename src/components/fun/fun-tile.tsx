import Link from "next/link";
import type { FunPick } from "@/lib/fun-picks";
import { funKindLabel, funPath } from "@/lib/fun-picks";

export function FunTile({ pick }: { pick: FunPick }) {
  const href = funPath(pick.slug);

  return (
    <Link
      href={href}
      className={["group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl border p-4 shadow-sm transition-all duration-200", "hover:z-[1] hover:scale-[1.02] hover:shadow-lg", "focus-visible:outline-none focus-visible:ring-2", pick.tileClass].filter(Boolean).join(" ")}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] opacity-80">
          {funKindLabel[pick.kind]}
        </span>
      </div>
      <div className="mt-auto space-y-1.5">
        <h2
          className={["text-lg font-semibold leading-snug tracking-tight sm:text-xl", pick.titleClass].filter(Boolean).join(" ")}
        >
          {pick.title}
        </h2>
        {pick.note ? (
          <p className="text-[13px] leading-relaxed opacity-90 line-clamp-3 sm:text-sm">
            {pick.note}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
