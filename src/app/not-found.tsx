import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="landing min-h-screen">
      <SiteHeader />
      <section className="mx-auto flex max-w-4xl flex-col items-start px-6 py-24">
        <p
          className="text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          404
        </p>
        <h1
          className="mt-3 text-2xl text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
        >
          Nothing here.
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-dim)]">
          This page doesn&apos;t exist, or moved. Try the dashboard or head back home.
        </p>
        <div className="mt-6 flex gap-4">
          <Link
            href="/"
            className="rounded border border-[var(--ink)] px-4 py-2.5 font-mono text-sm text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
          >
            Back home
          </Link>
          <Link
            href="/dashboard"
            className="rounded px-4 py-2.5 font-mono text-sm text-[var(--paper)]"
            style={{ background: "var(--accent)" }}
          >
            Go to dashboard
          </Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
