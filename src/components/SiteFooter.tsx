import Link from "next/link";
import { AnvilMark } from "./AnvilMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div
        className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[var(--ink-dim)] sm:flex-row sm:items-center"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <span className="flex items-center gap-2">
          <AnvilMark className="h-3.5 w-3.5" />
          Anvil Interactive Solutions
        </span>
        <nav className="flex flex-wrap items-center gap-4">
          <Link href="/pricing" className="hover:text-[var(--ink)]">
            Pricing
          </Link>
          <Link href="/docs" className="hover:text-[var(--ink)]">
            Docs
          </Link>
          <Link href="/about" className="hover:text-[var(--ink)]">
            About
          </Link>
          <Link href="/terms" className="hover:text-[var(--ink)]">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-[var(--ink)]">
            Privacy
          </Link>
        </nav>
        <span>Built for Blender</span>
      </div>
    </footer>
  );
}