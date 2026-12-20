"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald text-sm font-bold text-white"
            aria-hidden="true"
          >
            見
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-bold leading-none text-navy sm:text-lg">
              {site.name}
            </span>
            <span className="mt-1 block truncate text-[11px] tracking-wide text-slate">
              新電力・電気代の比較案内
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-navy lg:flex" aria-label="主要メニュー">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-emerald">
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="min-h-11 shrink-0 rounded-lg border border-line-strong bg-white px-3 py-2 text-sm font-medium text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "閉じる" : "メニュー"}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-paper px-4 py-3 lg:hidden" aria-label="モバイルメニュー">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-2 py-2.5 text-navy hover:bg-emerald-soft"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
