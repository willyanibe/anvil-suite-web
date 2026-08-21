import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function PrivacyPage() {
  return (
    <div className="landing min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-2xl px-6 pb-16 pt-10">
        <p
          className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--ink-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Privacy Policy
        </p>
        <h1
          className="text-2xl text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
        >
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--ink-dim)]">Last updated: [date]</p>

        <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-[var(--ink-dim)]">
          <p>
            This Policy explains what data Anvil Interactive Solutions
            collects through Anvil Suite, the dashboard, and the addon, and
            how it's used.
          </p>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">1. What we collect</h2>
            <p>
              Account email and authentication data (via Supabase Auth);
              license and seat information, including a machine fingerprint
              used to bind a license to a device; token usage counts; and
              payment metadata from Flutterwave (we do not store your card
              details ourselves).
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">2. How we use it</h2>
            <p>
              To issue and verify license entitlements, enforce seat and
              token limits, process payments, and respond to support
              requests. We do not sell personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">3. Third parties</h2>
            <p>
              We use Supabase for authentication and data storage, Flutterwave
              for payment processing, and Vercel for hosting. Each processes
              data under their own privacy policies.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">4. Data retention</h2>
            <p>
              License and purchase records are retained for as long as your
              account is active, and as needed to comply with financial
              record-keeping obligations.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">5. Your rights</h2>
            <p>
              You can request a copy of your data or ask us to delete your
              account by contacting us. Some data may be retained where
              required by law (e.g. transaction records).
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-mono text-[var(--ink)]">6. Contact</h2>
            <p>
              Questions about this Policy can be sent to{" "}
              <a href="mailto:anvilinteractivesolutions@gmail.com" className="text-[var(--accent)] hover:underline">
                anvilinteractivesolutions@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="mt-4 rounded border border-dashed border-[var(--line)] p-4 text-xs">
            This page is a starting template, not legal advice. If you sell
            to regions covered by GDPR, NDPR, CCPA, or similar data
            protection laws, have this reviewed to confirm it meets those
            specific requirements.
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
