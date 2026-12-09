"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 -mx-5 bg-paper px-5 sm:-mx-10 sm:px-10">
      <nav className="flex items-center justify-between gap-4 border-b border-ink py-5">
        <Link href="/" className="flex items-baseline gap-4">
          <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
            {site.wordmark}
          </span>
          <span className="hidden font-mono text-xs text-muted md:inline">
            {site.role.toUpperCase()}, {site.city.toUpperCase()}
          </span>
        </Link>

        <div className="hidden items-center gap-7 font-mono text-[13px] md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={pathname === item.href ? "text-marker" : "hover:text-marker"}
            >
              {item.label.toUpperCase()}
            </Link>
          ))}
          <Link href="/book" className="bg-ink px-5 py-3 text-paper hover:bg-marker">
            BOOK A DATE
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 p-2 font-mono text-[13px] md:hidden"
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="flex flex-col border-b border-ink pb-6 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`border-b border-ink/15 py-4 text-3xl font-extrabold tracking-tight ${pathname === item.href ? "text-marker" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/book" className="mt-6 bg-ink py-4 text-center font-mono text-sm text-paper">
            BOOK A DATE
          </Link>
        </div>
      )}
    </header>
  );
}
