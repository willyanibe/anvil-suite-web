import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const STEPS = [
  {
    n: "01",
    title: "Download the addon",
    body: "Download the .zip from your dashboard, or install it directly from Superhive, Fab, or BlenderKit if that's where you bought it.",
  },
  {
    n: "02",
    title: "Install in Blender",
    body: "Edit -> Preferences -> Add-ons -> Install. Select the .zip you downloaded. Enable the checkbox next to Anvil Suite once it appears in the list.",
  },
  {
    n: "03",
    title: "Get your license key",
    body: "Sign in to your dashboard. If you've already paid, your key is shown there with a Copy button. If you bought through Superhive or Gumroad, paste that receipt's key under \"Link a purchase.\"",
  },
  {
    n: "04",
    title: "Activate in the addon",
    body: "Open the N-panel in the 3D viewport, find the Anvil Suite tab, paste your license key, and click Activate. This binds the license to this machine.",
  },
  {
    n: "05",
    title: "Confirm it's working",
    body: "The panel should show your tier and token balance. Free tier shows a countdown to your next refill; Ultra shows Unlimited.",
  },
];

export default function DocsPage() {
  return (
    <div className="landing min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-3xl px-6 pb-10 pt-10">
        <p
          className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Docs
        </p>
        <h1
          className="max-w-lg text-[2.2rem] leading-[1.1] text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.01em" }}
        >
          Get running in five steps.
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <div className="flex flex-col">
          {STEPS.map((step) => (
            <div key={step.n} className="flex gap-5 border-t border-[var(--line)] py-6 last:border-b">
              <span
                className="w-8 shrink-0 text-sm text-[var(--ink-dim)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {step.n}
              </span>
              <div>
                <p
                  className="text-[15px] text-[var(--ink)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {step.title}
                </p>
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[var(--ink-dim)]">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <div className="rounded border border-[var(--line)] p-6">
          <p
            className="text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Troubleshooting
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dim)]">
            If activation fails, check that your license key was copied without
            extra spaces. If you're offline, the addon stays active for 7 days
            (individual) or 30 days (studio) since your last successful check-in
            before it falls back to free tier. Reconnect and reopen Blender to
            refresh it.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
