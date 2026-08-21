import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function TermsPage() {
  return (
    <div className="landing min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-2xl px-6 pb-16 pt-10">
        <p
          className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Terms of Service
        </p>
        <h1
          className="text-2xl text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
        >
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-[var(--ink-dim)]">Last updated: [date]</p>

        <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-[var(--ink-dim)]">
          <p>
            These Terms govern your use of Anvil Suite and any associated
            software, license keys, and services (the &quot;Service&quot;)
            provided by Anvil Interactive Solutions (&quot;we,&quot;
            &quot;us&quot;). By creating an account or using the Service, you
            agree to these Terms.
          </p>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">1. License</h2>
            <p>
              Subject to payment of applicable fees, we grant you a
              non-exclusive, non-transferable license to use Anvil Suite on
              the number of machines permitted by your seat type (individual
              or studio). You may not resell, sublicense, or redistribute
              license keys.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">2. Tokens and tiers</h2>
            <p>
              Free tier accounts receive a token allowance that refills on a
              rolling basis as described in-product. Ultra tier accounts
              receive unlimited token usage across included modules for the
              duration of an active subscription or valid perpetual license.
              We reserve the right to adjust token costs or allowances with
              reasonable notice.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">3. Payments and refunds</h2>
            <p>
              Payments are processed by Flutterwave. One-time purchases are
              final except where required by law. Subscription plans renew
              automatically until canceled; cancellation takes effect at the
              end of the current billing period.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">4. Acceptable use</h2>
            <p>
              You may not reverse engineer the license verification system,
              attempt to forge or bypass entitlement checks, or use the
              Service to build a competing product from our source code.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">5. Disclaimer and liability</h2>
            <p>
              The Service is provided &quot;as is&quot; without warranties of
              any kind. To the maximum extent permitted by law, we are not
              liable for indirect, incidental, or consequential damages
              arising from use of the Service, including lost work or render
              time.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">6. Changes</h2>
            <p>
              We may update these Terms from time to time. Continued use of
              the Service after changes take effect constitutes acceptance of
              the revised Terms.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">7. Contact</h2>
            <p>
              Questions about these Terms can be sent to{" "}
              <a href="mailto:anvilinteractivesolutions@gmail.com" className="text-[var(--accent)] hover:underline">
                anvilinteractivesolutions@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="mt-4 rounded border border-dashed border-[var(--line)] p-4 text-xs">
            This page is a starting template, not legal advice. Have a
            lawyer review it before relying on it for a live product,
            particularly around refund policy, jurisdiction, and consumer
            protection law in the regions you sell to.
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
