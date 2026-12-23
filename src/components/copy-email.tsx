"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      aria-label={copied ? "Email address copied" : "Copy email address"}
      onClick={() => {
        navigator.clipboard.writeText(email).then(
          () => setCopied(true),
          () => {},
        );
      }}
      className="row-detail rounded-xl px-3 py-2.5 leading-6 transition-colors hover:text-ink"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
