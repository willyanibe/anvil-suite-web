import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function AboutPage() {
  return (
    <div className="landing min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-3xl px-6 pb-16 pt-10">
        <p
          className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          About
        </p>
        <h1
          className="max-w-lg text-[2.2rem] leading-[1.1] text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.01em" }}
        >
          Built by people who use Blender every day.
        </h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--ink-dim)]">
          Anvil Interactive Solutions builds developer tools for 3D pipelines --
          Blender addons, Unreal Engine integrations, and the CAD and UV
          tooling that sits between them. Anvil Suite brings six of those
          tools together under one license and one token pool, so switching
          addons mid-project stops being the bottleneck.
        </p>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--ink-dim)]">
          We ship updates directly, we read every support email, and we build
          for the workflow we actually use ourselves.
        </p>

        <div className="mt-10 rounded border border-[var(--line)] p-6">
          <p
            className="text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Contact
          </p>
          <a
            href="mailto:anvilinteractivesolutions@gmail.com"
            className="mt-2 inline-block font-mono text-sm text-[var(--accent)] hover:underline"
          >
            anvilinteractivesolutions@gmail.com
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
