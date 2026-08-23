import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Faq } from "@/components/Faq";

const FAQ_ITEMS = [
  {
    question: "Can I switch from Free to Ultra later?",
    answer:
      "Yes. Buy Ultra any time from your dashboard and it applies to your existing account immediately \u2014 no need to create a new one.",
  },
  {
    question: "What happens if I go offline?",
    answer:
      "Your license stays valid for 7 days (individual seats) or 30 days (studio seats) after your last successful check-in, so a bad connection or an unplugged laptop doesn't interrupt a render.",
  },
  {
    question: "What counts as a seat?",
    answer:
      "One seat is one activated machine. Individual licenses include 1 seat; studio licenses include up to 5, and you can deactivate a seat from your dashboard to free it up for a new machine.",
  },
  {
    question: "Do refunds exist?",
    answer:
      "Reach out within 14 days of purchase if Anvil Suite isn't working for you and we'll sort it out \u2014 see the Terms page for the full policy.",
  },
  {
    question: "I bought through Superhive or Gumroad \u2014 do I still need an account here?",
    answer:
      "Yes, create a free account and paste your receipt's license key under \u201cLink a purchase\u201d on your dashboard. That's what lets you activate the addon and manage seats.",
  },
];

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

      <section className="mx-auto max-w-4xl px-6 pb-10 pt-10">
        <p
          className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Pricing
        </p>
        <h1
          className="max-w-lg text-[2.6rem] leading-[1.05] text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "-0.02em" }}
        >
          One license. Every module.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ink-dim)]">
          Free gets you real work done every month. Ultra removes the ceiling.
          No per-module pricing, no add-ons to track.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16">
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

          <div
            className="relative overflow-hidden rounded-lg p-7"
            style={{ background: "#14140f" }}
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-25 blur-3xl"
              style={{ background: "var(--accent-glow)" }}
              aria-hidden="true"
            />
            <p
              className="relative text-xs uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-mono)", color: "var(--accent-glow)" }}
            >
              Ultra
            </p>
            <p
              className="relative mt-2 text-3xl text-[#f5f5f0]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
            >
              $19
              <span className="text-base font-normal text-white/50"> one-time</span>
            </p>
            <p className="relative mt-1 text-sm text-white/50">Unlimited tokens, all modules</p>
            <Link
              href="/login"
              className="relative mt-6 inline-block rounded px-4 py-2.5 text-sm"
              style={{ background: "var(--accent-glow)", color: "#0c231d", fontFamily: "var(--font-mono)" }}
            >
              Buy Ultra
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16">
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

      <section className="border-t border-[var(--line)] bg-[var(--paper-raised)]">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <p
            className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            FAQ
          </p>
          <Faq items={FAQ_ITEMS} />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}