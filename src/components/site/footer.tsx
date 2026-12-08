import Link from "next/link";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "یادگیری",
    links: [
      { href: "/roadmap", label: "نقشه راه کامل" },
      { href: "/book", label: "کتاب Rust" },
      { href: "/examples", label: "Rust by Example" },
    ],
  },
  {
    title: "تمرین",
    links: [
      { href: "/quiz", label: "۱۰۰۰ سؤال چهارگزینه‌ای" },
      { href: "/leetcode", label: "الگوریتم‌های کلاسیک" },
      { href: "/exercises", label: "تمرین‌های کدنویسی" },
      { href: "/rustlings", label: "تمرین‌های Rustlings" },
      { href: "/progress", label: "چک‌لیست پیشرفت" },
    ],
  },
  {
    title: "مرجع",
    links: [
      { href: "/std", label: "کتابخانه استاندارد" },
      { href: "/cargo", label: "مستندات کارگو" },
      { href: "/resources", label: "منابع منتخب" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-mono text-lg font-bold text-primary-foreground">
                R
              </span>
              <span className="font-bold">آکادمی راست</span>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              مرجع فارسی یادگیری زبان Rust: از نصب ابزارها تا پروژه‌های واقعی،
              بدون نیاز به خروج از سایت.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="space-y-2.5">
              <h3 className="text-sm font-bold text-foreground/90">{col.title}</h3>
              <ul className="space-y-1.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-9 flex flex-col items-start gap-2 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            ساخته‌شده توسط{" "}
            <span className="font-semibold text-foreground/90">مهدی ولایتی</span>
          </p>
          <a
            href="https://t.me/TheMahdiDev"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-primary underline-offset-4 hover:underline"
            dir="ltr"
          >
            t.me/TheMahdiDev
          </a>
        </div>
      </div>
    </footer>
  );
}
