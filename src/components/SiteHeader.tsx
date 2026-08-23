"use client";

import { useState } from "react";
import Link from "next/link";
import { AnvilMark } from "./AnvilMark";

const LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative border-b border-[var(--line)]">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm tracking-tight text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <AnvilMark className="h-5 w-5" />
          Anvil Suite
        </Link>

        <nav
          className="hidden items-center gap-6 text-sm md:flex"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-[var(--ink-dim)] hover:text-[var(--ink)]">
              {link.label}
            </Link>
          ))}
          <Link href="/login" className="text-[var(--ink-dim)] hover:text-[var(--ink)]">
            Sign in
          </Link>
          <Link
            href="/login"
            className="rounded border border-[var(--ink)] px-3 py-1.5 text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
          >
            Get started
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className="h-px w-5 bg-[var(--ink)] transition-transform"
            style={{ transform: open ? "translateY(3px) rotate(45deg)" : "none" }}
          />
          <span
            className="h-px w-5 bg-[var(--ink)] transition-transform"
            style={{ transform: open ? "translateY(-3px) rotate(-45deg)" : "none" }}
          />
        </button>
      </div>

      {open && (
        <nav
          className="flex flex-col border-t border-[var(--line)] bg-[var(--paper)] px-6 py-4 md:hidden"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-[var(--line)] py-3 text-sm text-[var(--ink-dim)] last:border-b-0"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="border-b border-[var(--line)] py-3 text-sm text-[var(--ink-dim)]"
          >
            Sign in
          </Link>
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="mt-4 rounded bg-[var(--ink)] px-4 py-2.5 text-center text-sm text-[var(--paper)]"
          >
            Get started
          </Link>
        </nav>
      )}
    </header>
  );
}