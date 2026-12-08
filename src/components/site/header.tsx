"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "cn";

const navItems = [
  { href: "/roadmap", label: "نقشه راه" },
  { href: "/exercises", label: "تمرین‌ها" },
  { href: "/rustlings", label: "Rustlings" },
  { href: "/quiz", label: "۱۰۰۰ تمرین" },
  { href: "/leetcode", label: "الگوریتم" },
  { href: "/book", label: "کتاب Rust" },
  { href: "/examples", label: "مثال‌ها" },
  { href: "/std", label: "std" },
  { href: "/cargo", label: "کارگو" },
  { href: "/resources", label: "منابع" },
  { href: "/progress", label: "چک‌لیست" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-mono text-lg font-bold text-primary-foreground shadow-[0_0_18px_-4px] shadow-primary/60">
            R
          </span>
          <span className="font-bold text-[15px]">
            آکادمی راست
            <span className="mr-1.5 hidden text-xs font-medium text-muted-foreground sm:inline">
              Rust به فارسی
            </span>
          </span>
        </Link>

        <nav className="mr-2 hidden flex-1 items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium transition-colors",
                isActive(item.href)
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1 lg:hidden" />

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="منو"
          className="inline-flex size-9 items-center justify-center rounded-lg border bg-card lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t bg-background px-4 pb-4 pt-2 lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium",
                  isActive(item.href)
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
