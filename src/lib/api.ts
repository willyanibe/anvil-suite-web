import { getSupabaseBrowser } from "./supabaseBrowser";

async function authedFetch(path: string, init?: RequestInit) {
  const supabase = getSupabaseBrowser();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) {
    throw new Error("not_authenticated");
  }
  const res = await fetch(path, {
    ...init,
    headers: {
      ...(init?.headers || {}),
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `request_failed_${res.status}`);
  }
  return res.json();
}

export interface SeatInfo {
  seat_id: string;
  machine_fingerprint: string;
  active: boolean;
  token_balance: number;
  token_period_start: number;
  last_seen_at: number;
}

export interface LicenseInfo {
  license_id: string;
  license_key: string;
  tier: "free" | "ultra";
  modules: string[];
  seat_type: "individual" | "studio";
  max_seats: number;
  subscription_status: "active" | "canceled" | "past_due" | "none";
  subscription_renews_at: number | null;
  seats: SeatInfo[];
}

export async function fetchEntitlements(): Promise<{ licenses: LicenseInfo[] }> {
  return authedFetch("/api/v1/entitlements");
}

export async function redeemLicenseKey(licenseKey: string): Promise<{ license_id: string }> {
  return authedFetch("/api/v1/purchase/redeem", {
    method: "POST",
    body: JSON.stringify({ licenseKey }),
  });
}

export async function deactivateSeat(seatId: string): Promise<void> {
  await authedFetch("/api/v1/license/deactivate", {
    method: "POST",
    body: JSON.stringify({ seatId }),
  });
}

export async function startCheckout(email: string): Promise<{ link: string }> {
  return authedFetch("/api/v1/checkout", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function confirmCheckout(transactionId: string): Promise<{ confirmed: boolean }> {
  return authedFetch("/api/v1/checkout/confirm", {
    method: "POST",
    body: JSON.stringify({ transactionId }),
  });
}