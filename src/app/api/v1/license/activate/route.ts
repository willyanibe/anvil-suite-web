import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { signEntitlement } from "@/lib/signing";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { EntitlementPayload } from "@/lib/types";

const FREE_TOKEN_ALLOWANCE = 15;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { licenseKey, machineFingerprint } = body as {
    licenseKey?: string;
    machineFingerprint?: string;
  };

  if (!licenseKey || !machineFingerprint) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const allowed = await checkRateLimit(`activate:${licenseKey}`);
  if (!allowed) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const supabase = getSupabaseAdmin();

  const { data: license, error: licenseError } = await supabase
    .from("licenses")
    .select("*")
    .eq("license_key", licenseKey)
    .maybeSingle();

  if (licenseError || !license) {
    return NextResponse.json({ error: "license_not_found" }, { status: 404 });
  }

  const { data: activeSeats } = await supabase
    .from("seats")
    .select("*")
    .eq("license_id", license.id)
    .eq("active", true);

  const seats = activeSeats || [];
  const existingSeat = seats.find((s) => s.machine_fingerprint === machineFingerprint);

  if (!existingSeat && seats.length >= license.max_seats) {
    return NextResponse.json({ error: "seat_limit_reached" }, { status: 409 });
  }

  const now = Date.now() / 1000;
  let tokenBalance = FREE_TOKEN_ALLOWANCE;
  let tokenPeriodStart = now;
  let seatId: string;

  if (existingSeat) {
    tokenBalance = existingSeat.token_balance;
    tokenPeriodStart = new Date(existingSeat.token_period_start).getTime() / 1000;
    seatId = existingSeat.id;
    await supabase
      .from("seats")
      .update({ last_issued_at: new Date().toISOString(), last_seen_at: new Date().toISOString() })
      .eq("id", existingSeat.id);
  } else {
    const { data: newSeat, error: seatError } = await supabase
      .from("seats")
      .insert({
        owner_uid: license.owner_uid,
        license_id: license.id,
        machine_fingerprint: machineFingerprint,
        active: true,
        token_balance: tokenBalance,
        token_period_start: new Date().toISOString(),
        last_issued_at: new Date().toISOString(),
        last_seen_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (seatError || !newSeat) {
      return NextResponse.json({ error: "seat_create_failed" }, { status: 500 });
    }
    seatId = newSeat.id;
  }

  const payload: EntitlementPayload = {
    tier: license.tier,
    modules: license.modules,
    expiry:
      license.subscription_status === "active"
        ? license.subscription_renews_at
          ? new Date(license.subscription_renews_at).getTime() / 1000
          : null
        : null,
    seat_id: seatId,
    seat_type: license.seat_type,
    issued_at: now,
    machine_fingerprint: machineFingerprint,
    token_balance: license.tier === "ultra" ? -1 : tokenBalance,
    token_period_start: tokenPeriodStart,
  };

  const signed = signEntitlement(payload);
  return NextResponse.json(signed);
}