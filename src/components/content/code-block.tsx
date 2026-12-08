"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export function CodeBlock({
  text,
  lang,
  title,
}: {
  text: string;
  lang?: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // کلیپ‌بورد در دسترس نیست؛ بی‌صدا رد می‌شویم
    }
  }

  const label = title ?? lang;

  return (
    <div className="group overflow-hidden rounded-xl border bg-[oklch(0.16_0.012_45)] shadow-sm">
      <div className="flex items-center justify-between border-b bg-white/[0.03] px-3 py-1.5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {lang === "bash" ? (
            <Terminal className="size-3.5" />
          ) : (
            <span className="font-mono uppercase tracking-wider">{label}</span>
          )}
          {title && lang ? (
            <span className="font-mono opacity-70">{lang}</span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="کپی کد"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span className="text-emerald-400">کپی شد</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>کپی</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-left font-mono text-[13px] leading-6 text-foreground/90">
        <code>{text}</code>
      </pre>
    </div>
  );
}
