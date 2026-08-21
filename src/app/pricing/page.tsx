import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const FEATURES: { label: string; free: string; ultra: string }[] = [
  { label: "Modules included", free: "All 6", ultra: "All 6" },
  { label: "Tokens", free: "15 / 30 days", ultra: "Unlimited" },
  { label: "Seats", free: "1 individual", ultra: "1 individual or 5 studio" },
  { label: "Offline grace window", free: "7 days", ultra: "7 days · 30 for studio" },
  { label: "Priority support", free: "—", ultra: "Included" },
];

export default function PricingPage() {
  return (
    <div className="landing min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-3xl px-6 pb-10 pt-10">
        <p
          className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Pricing
        </p>
        <h1
          className="max-w-lg text-[2.2rem] leading-[1.1] text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.01em" }}
        >
          One license. Every module.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ink-dim)]">
          Free gets you real work done every month. Ultra removes the ceiling.
          No per-module pricing, no add-ons to track.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded border border-[var(--line)] p-7">
            <p
              className="text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Free
            </p>
            <p
              className="mt-2 text-3xl text-[var(--ink)]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
            >
              $0
            </p>
            <p className="mt-1 text-sm text-[var(--ink-dim)]">15 tokens every 30 days</p>
            <Link
              href="/login"
              className="mt-6 inline-block rounded border border-[var(--ink)] px-4 py-2.5 text-sm text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Create account
            </Link>
          </div>

          <div className="rounded border border-[var(--accent)] p-7">
            <p
              className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Ultra
            </p>
            <p
              className="mt-2 text-3xl text-[var(--ink)]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
            >
              ₦15,000
              <span className="text-base font-normal text-[var(--ink-dim)]"> one-time</span>
            </p>
            <p className="mt-1 text-sm text-[var(--ink-dim)]">Unlimited tokens, all modules</p>
            <Link
              href="/login"
              className="mt-6 inline-block rounded px-4 py-2.5 text-sm text-[var(--paper)]"
              style={{ background: "var(--accent)", fontFamily: "var(--font-mono)" }}
            >
              Buy Ultra
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <div className="border-t border-[var(--line)]">
          {FEATURES.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-3 gap-4 border-b border-[var(--line)] py-4 text-sm"
            >
              <span className="text-[var(--ink-dim)]">{row.label}</span>
              <span className="font-mono text-[var(--ink)]">{row.free}</span>
              <span className="font-mono text-[var(--ink)]">{row.ultra}</span>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
