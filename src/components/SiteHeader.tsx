import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
      <Link
        href="/"
        className="text-sm tracking-tight text-[var(--ink)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Anvil Suite
      </Link>
      <nav
        className="flex items-center gap-5 text-sm"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <Link href="/pricing" className="hidden text-[var(--ink-dim)] hover:text-[var(--ink)] sm:inline">
          Pricing
        </Link>
        <Link href="/docs" className="hidden text-[var(--ink-dim)] hover:text-[var(--ink)] sm:inline">
          Docs
        </Link>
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
    </header>
  );
}
