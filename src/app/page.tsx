"use client";

export const dynamic = "force-dynamic";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/authContext";
import { PipelineDiagram } from "@/components/PipelineDiagram";
import { ModuleStrip } from "@/components/ModuleStrip";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (user) router.replace("/dashboard");
  }, [loading, user, router]);

  if (loading || user) {
    return <div className="landing min-h-screen" />;
  }

  return (
    <div className="landing min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <span
          className="text-sm tracking-tight text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Anvil Suite
        </span>
        <nav className="flex items-center gap-5 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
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

      <section className="mx-auto max-w-3xl px-6 pb-14 pt-10">
        <p
          className="mb-5 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          6 modules · 1 addon · 15 free tokens a month
        </p>
        <h1
          className="max-w-xl text-[2.4rem] leading-[1.12] text-[var(--ink)] md:text-[3rem]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.01em" }}
        >
          Stop tabbing between six addons to finish one mesh.
        </h1>
        <p
          className="mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Retopo, unwrap, CAD import, print prep, and the Unreal handoff — one
          license, one token pool, no per-addon receipts to track down at tax time.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/login"
            className="rounded px-5 py-3 text-sm font-medium text-[var(--paper)]"
            style={{ background: "var(--accent)", fontFamily: "var(--font-mono)" }}
          >
            Create account
          </Link>
          <a
            href="#modules"
            className="text-sm text-[var(--ink-dim)] hover:text-[var(--ink)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            See the modules ↓
          </a>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--paper-raised)]">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <Reveal>
            <PipelineDiagram />
          </Reveal>
        </div>
      </section>

      <section id="modules" className="mx-auto max-w-3xl px-6 py-16">
        <p
          className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          The shelf
        </p>
        <Reveal>
          <ModuleStrip />
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <Reveal>
          <div className="grid gap-10 border-t border-[var(--line)] pt-12 md:grid-cols-3">
          <div>
            <p
              className="text-xs uppercase tracking-[0.18em] text-[var(--ink)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Free tier
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dim)]">
              15 tokens, rolling 30 days from your first spend — not a calendar reset
              you lose if you sign up mid-month.
            </p>
          </div>
          <div>
            <p
              className="text-xs uppercase tracking-[0.18em] text-[var(--ink)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Ultra
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dim)]">
              Unlimited tokens, all six modules, studio seats. One line item instead
              of six.
            </p>
          </div>
          <div>
            <p
              className="text-xs uppercase tracking-[0.18em] text-[var(--ink)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Grace window
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dim)]">
              7 days offline on an individual seat, 30 on a studio seat. A dead
              connection doesn't kill a render.
            </p>
          </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-[var(--line)]">
        <div
          className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8 text-xs text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span>Anvil Interactive Solutions</span>
          <span>Built for Blender</span>
        </div>
      </footer>
    </div>
  );
}