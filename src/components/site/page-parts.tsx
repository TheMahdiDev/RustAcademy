import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** سربرگ صفحات بخش‌ها */
export function PageHero({
  badge,
  title,
  en,
  desc,
}: {
  badge: string;
  title: string;
  en: string;
  desc: string;
}) {
  return (
    <div className="border-b bg-gradient-to-b from-primary/[0.08] to-transparent">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {badge}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
          <span className="mr-3 font-mono text-base font-medium text-muted-foreground" dir="ltr">
            {en}
          </span>
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-8 text-muted-foreground">
          {desc}
        </p>
      </div>
    </div>
  );
}

/** چیدمان دو ستونه صفحات جزئیات: فهرست کنار + محتوا */
export function DetailShell({
  sideTitle,
  sideHref,
  items,
  activeSlug,
  renderItem,
  children,
}: {
  sideTitle: string;
  sideHref: string;
  /** هر آیتم: href، عنوان و نشانه فعال‌بودن بر اساس slug فعلی */
  items: { href: string; label: string; hint?: string; slug: string }[];
  activeSlug: string;
  renderItem?: (item: { href: string; label: string; hint?: string; slug: string; active: boolean }) => React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8">
      <aside className="sticky top-[72px] hidden h-[calc(100vh-88px)] w-72 shrink-0 overflow-y-auto rounded-xl border bg-card/40 p-3 lg:block">
        <Link
          href={sideHref}
          className="mb-2 flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronRight className="size-4 rotate-180" />
          {sideTitle}
        </Link>
        <nav className="space-y-0.5">
          {items.map((it) => {
            const active = it.slug === activeSlug;
            return (
              <Link
                key={it.slug}
                href={it.href}
                className={`block rounded-lg px-3 py-2 text-[13.5px] transition-colors ${
                  active
                    ? "bg-primary/15 font-semibold text-primary"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                }`}
              >
                {it.label}
                {it.hint && (
                  <span className="mt-0.5 block text-[11px] font-normal text-muted-foreground/70" dir="ltr">
                    {it.hint}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <nav className="mb-6 lg:hidden">
          <div className="flex gap-1.5 overflow-x-auto pb-2">
            {items.map((it) => {
              const active = it.slug === activeSlug;
              return (
                <Link
                  key={it.slug}
                  href={it.href}
                  className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium ${
                    active
                      ? "border-primary/50 bg-primary/15 text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {it.label}
                </Link>
              );
            })}
          </div>
        </nav>
        <article className="min-w-0">{children}</article>
      </div>
    </div>
  );
}
