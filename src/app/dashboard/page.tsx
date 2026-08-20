"use client";

export const dynamic = "force-dynamic";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RequireAuth } from "@/components/RequireAuth";
import { TopNav } from "@/components/TopNav";
import { RedeemForm } from "@/components/RedeemForm";
import { LicenseCard } from "@/components/LicenseCard";
import { KeyGlyph } from "@/components/KeyGlyph";
import { confirmCheckout, fetchEntitlements, LicenseInfo, startCheckout } from "@/lib/api";
import { useAuth } from "@/lib/authContext";

function DashboardContent() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [licenses, setLicenses] = useState<LicenseInfo[] | null>(null);
  const [error, setError] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [checkoutPending, setCheckoutPending] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const load = useCallback(() => {
    fetchEntitlements()
      .then((res) => setLicenses(res.licenses))
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const status = searchParams.get("checkout");
    const transactionId = searchParams.get("transaction_id");
    if (status !== "success" || !transactionId) return;

    setConfirming(true);
    confirmCheckout(transactionId)
      .then(() => {
        load();
      })
      .catch(() => {
        setCheckoutError(
          "We couldn't confirm that payment automatically. If you were charged, it can take a minute — refresh this page shortly."
        );
      })
      .finally(() => {
        setConfirming(false);
        router.replace("/dashboard");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleBuy() {
    if (!user?.email) return;
    setCheckoutError(null);
    setCheckoutPending(true);
    try {
      const { link } = await startCheckout(user.email);
      window.location.href = link;
    } catch {
      setCheckoutError("Couldn't start checkout. Try again in a moment.");
      setCheckoutPending(false);
    }
  }

  const hasLicenses = licenses !== null && licenses.length > 0;

  return (
    <div className="min-h-screen bg-paper">
      <TopNav />

      <div className="border-b border-line bg-paper-raised">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <p className="mb-1 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim">Account</p>
          <h1 className="font-display text-3xl font-medium text-ink">Your licenses</h1>
          <p className="mt-2 max-w-md text-sm text-ink-dim">
            Every seat and token balance tied to{" "}
            <span className="font-mono text-ink">{user?.email}</span> lives here.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-6 py-12">
        {confirming && (
          <p className="mb-6 font-mono text-sm text-ink-dim">Confirming your payment…</p>
        )}

        {error && (
          <p className="mb-6 text-sm text-danger">
            Couldn&apos;t load your licenses. Try refreshing the page.
          </p>
        )}

        {licenses === null && !error && (
          <p className="font-mono text-sm text-ink-dim">Loading…</p>
        )}

        {licenses !== null && !hasLicenses && (
          <div className="mb-8 flex flex-col items-start gap-4 rounded border border-dashed border-line px-8 py-12">
            <span className="text-ink-dim">
              <KeyGlyph />
            </span>
            <div>
              <p className="font-display text-lg font-medium text-ink">No licenses yet</p>
              <p className="mt-1.5 max-w-sm text-sm text-ink-dim">
                Once you link a purchase below, it shows up here with its token balance,
                seat status, and everything else the addon needs to activate.
              </p>
              <button
                onClick={handleBuy}
                disabled={checkoutPending}
                className="mt-4 rounded bg-accent px-4 py-2.5 font-mono text-sm text-paper disabled:opacity-50"
              >
                {checkoutPending ? "Starting checkout…" : "Buy Anvil Suite Ultra"}
              </button>
              {checkoutError && <p className="mt-2 text-sm text-danger">{checkoutError}</p>}
            </div>
          </div>
        )}

        {hasLicenses && (
          <div className="mb-8 flex flex-col gap-5">
            {licenses!.map((license) => (
              <LicenseCard key={license.license_id} license={license} onChanged={load} />
            ))}
          </div>
        )}

        {!hasLicenses && (
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-ink-dim">
            Bought on Superhive or Gumroad instead?
          </p>
        )}
        <RedeemForm onRedeemed={load} />
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <RequireAuth>
      <DashboardContent />
    </RequireAuth>
  );
}