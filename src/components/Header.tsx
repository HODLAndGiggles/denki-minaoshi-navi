"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-sm font-bold text-white" aria-hidden="true">
            見
          </span>
          <span>
            <span className="block font-serif text-lg leading-none text-navy">{site.name}</span>
            <span className="mt-1 block text-[11px] tracking-wide text-muted">新電力・電気代の比較案内</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-navy lg:flex" aria-label="主要メニュー">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-emerald">
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="min-h-11 rounded-md border border-line px-3 py-2 text-sm text-navy lg:hidden"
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
                  className="block rounded-md px-2 py-2 text-navy hover:bg-emerald-soft"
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
