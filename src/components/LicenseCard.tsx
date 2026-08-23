"use client";

import { useState } from "react";
import { LicenseInfo, deactivateSeat } from "@/lib/api";

const TOKEN_PERIOD_SECONDS = 30 * 24 * 60 * 60;
const FREE_TOKEN_ALLOWANCE = 15;

function daysUntilRefill(tokenPeriodStart: number): number {
  const elapsed = Date.now() / 1000 - tokenPeriodStart;
  const remaining = TOKEN_PERIOD_SECONDS - elapsed;
  return Math.max(0, Math.ceil(remaining / (24 * 60 * 60)));
}

function formatDate(unixSeconds: number | null): string {
  if (!unixSeconds) return "—";
  return new Date(unixSeconds * 1000).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function LicenseCard({
  license,
  onChanged,
}: {
  license: LicenseInfo;
  onChanged: () => void;
}) {
  const [pendingSeat, setPendingSeat] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const primarySeat = license.seats.find((s) => s.active);
  const activeSeatCount = license.seats.filter((s) => s.active).length;

  async function handleCopyKey() {
    await navigator.clipboard.writeText(license.license_key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function handleDeactivate(seatId: string) {
    setPendingSeat(seatId);
    try {
      await deactivateSeat(seatId);
      onChanged();
    } finally {
      setPendingSeat(null);
    }
  }

  const tokenPct =
    license.tier === "free" && primarySeat
      ? Math.min(100, Math.round((primarySeat.token_balance / FREE_TOKEN_ALLOWANCE) * 100))
      : 100;

  return (
    <div className="overflow-hidden rounded border border-line bg-paper-raised">
      {license.tier === "ultra" && (
        <div className="relative overflow-hidden bg-[#14140f] px-6 py-4">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-glow opacity-20 blur-2xl"
            aria-hidden="true"
          />
          <p className="relative font-mono text-xs uppercase tracking-[0.14em] text-accent-glow">
            {license.seat_type} seat
          </p>
          <div className="relative mt-1 flex items-center justify-between">
            <h2 className="font-display text-xl font-medium text-[#f5f5f0]">Ultra tier</h2>
            <span className="rounded-full bg-accent-glow/15 px-2.5 py-1 font-mono text-xs text-accent-glow">
              Unlimited tokens
            </span>
          </div>
        </div>
      )}

      <div className="p-6">
        {license.tier === "free" && (
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-dim">
                {license.seat_type} seat
              </p>
              <h2 className="mt-1 font-display text-xl font-medium text-ink">Free tier</h2>
            </div>
          </div>
        )}

      <div className="mt-5 flex items-center justify-between gap-3 rounded border border-line bg-paper px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
            License key
          </p>
          <p className="mt-0.5 truncate font-mono text-sm text-ink">{license.license_key}</p>
        </div>
        <button
          onClick={handleCopyKey}
          className="shrink-0 rounded border border-line px-3 py-1.5 font-mono text-xs text-ink hover:bg-black/[0.02]"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {license.tier === "free" && primarySeat && (
        <div className="mt-5">
          <div className="flex items-baseline justify-between font-mono text-xs text-ink-dim">
            <span>{primarySeat.token_balance} / {FREE_TOKEN_ALLOWANCE} tokens</span>
            <span>
              refills in {daysUntilRefill(primarySeat.token_period_start)} day
              {daysUntilRefill(primarySeat.token_period_start) === 1 ? "" : "s"}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${tokenPct}%` }}
            />
          </div>
        </div>
      )}

      {license.tier === "ultra" && (
        <div className="mt-5 rounded bg-black/[0.02] px-4 py-3 font-mono text-sm text-ink-dim">
          status <span className="text-ink capitalize">{license.subscription_status}</span>
          {license.subscription_status === "active" && (
            <> · renews {formatDate(license.subscription_renews_at)}</>
          )}
        </div>
      )}

      {license.tier === "ultra" && license.subscription_status !== "none" && (
        <a
          href={process.env.NEXT_PUBLIC_FLUTTERWAVE_PORTAL_URL || "#"}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block font-mono text-sm text-accent hover:underline"
        >
          Manage subscription →
        </a>
      )}

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-dim">Seats</p>
          <p className="font-mono text-xs text-ink-dim">
            {activeSeatCount} / {license.max_seats} active
          </p>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {license.seats.map((seat) => (
            <li
              key={seat.seat_id}
              className="flex items-center justify-between rounded border border-line px-3 py-2.5"
            >
              <div>
                <p className="font-mono text-xs text-ink">
                  {seat.machine_fingerprint.slice(0, 16)}…
                </p>
                <p className="mt-0.5 font-mono text-xs text-ink-dim">
                  {seat.active ? "active" : "deactivated"} · last seen {formatDate(seat.last_seen_at)}
                </p>
              </div>
              {seat.active && (
                <button
                  onClick={() => handleDeactivate(seat.seat_id)}
                  disabled={pendingSeat === seat.seat_id}
                  className="rounded border border-line px-2.5 py-1 font-mono text-xs text-ink hover:bg-black/[0.02] disabled:opacity-50"
                >
                  Deactivate
                </button>
              )}
            </li>
          ))}
          {license.seats.length === 0 && (
            <li className="font-mono text-xs text-ink-dim">
              No seats activated yet. Open the addon and enter your license key.
            </li>
          )}
        </ul>
      </div>
      </div>
    </div>
  );
}