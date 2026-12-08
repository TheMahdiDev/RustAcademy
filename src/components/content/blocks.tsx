import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import type { Block } from "@/data/types";
import { CodeBlock } from "@/components/content/code-block";

const noteStyles = {
  info: {
    icon: Info,
    cls: "border-sky-500/30 bg-sky-500/10 text-sky-100",
    iconCls: "text-sky-400",
  },
  warn: {
    icon: TriangleAlert,
    cls: "border-amber-500/30 bg-amber-500/10 text-amber-100",
    iconCls: "text-amber-400",
  },
  tip: {
    icon: Lightbulb,
    cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-100",
    iconCls: "text-emerald-400",
  },
} as const;

/** نمایش بلوک‌های محتوایی یک درس/فصل/مستند */
export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="leading-8 text-[15.5px] text-foreground/85">
                {b.text}
              </p>
            );
          case "h3":
            return (
              <h3
                key={i}
                className="flex items-center gap-2.5 pt-3 text-lg font-bold text-foreground"
              >
                <span className="h-5 w-1.5 rounded-full bg-primary" />
                {b.text}
              </h3>
            );
          case "list":
            return (
              <ul key={i} className="fa-list list-disc space-y-0 marker:text-primary/80">
                {b.items.map((item, j) => (
                  <li
                    key={j}
                    className="leading-7 text-[15px] text-foreground/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <CodeBlock
                key={i}
                text={b.text}
                lang={b.lang}
                title={b.title}
              />
            );
          case "note": {
            const s = noteStyles[b.tone ?? "info"];
            const Icon = s.icon;
            return (
              <div
                key={i}
                className={`flex gap-3 rounded-xl border px-4 py-3.5 ${s.cls}`}
              >
                <Icon className={`mt-1 size-4.5 shrink-0 ${s.iconCls}`} />
                <p className="text-sm leading-7">{b.text}</p>
              </div>
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
}
