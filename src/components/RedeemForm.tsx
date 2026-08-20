"use client";

import { useState, FormEvent } from "react";
import { redeemLicenseKey } from "@/lib/api";

export function RedeemForm({ onRedeemed }: { onRedeemed: () => void }) {
  const [key, setKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await redeemLicenseKey(key.trim());
      setKey("");
      onRedeemed();
    } catch (err) {
      const message = err instanceof Error ? err.message : "redeem_failed";
      if (message === "purchase_not_found") {
        setError("We couldn't find a purchase with that key.");
      } else if (message === "already_redeemed") {
        setError("This key has already been linked to an account.");
      } else {
        setError("Something went wrong. Check the key and try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded border border-line bg-paper-raised p-6"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-dim">Link a purchase</p>
        <p className="mt-2 text-sm text-ink-dim">
          Paste the license key from your Superhive, Gumroad, or TheAnvilStore receipt.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="ANVIL-XXXXXX-XXXXXX-XXXXXX-XXXXXX"
          required
          className="flex-1 rounded border border-line bg-paper px-3.5 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-ink"
        />
        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-accent px-5 py-3 font-mono text-sm text-paper transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          Link
        </button>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
    </form>
  );
}