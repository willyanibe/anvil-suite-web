import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimit";
import { signEntitlement } from "@/lib/signing";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { EntitlementPayload } from "@/lib/types";

const FREE_TOKEN_ALLOWANCE = 15;
const TOKEN_PERIOD_SECONDS = 30 * 24 * 60 * 60;

export async function POST(req: NextRequest) {
  const session = await requireAuth(req);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const allowed = await checkRateLimit(`refresh:${session.uid}`);
  if (!allowed) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const { seatId, reportedTokenBalance } = body as {
    seatId?: string;
    reportedTokenBalance?: number;
  };

  if (!seatId) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  const { data: seat } = await supabase.from("seats").select("*").eq("id", seatId).maybeSingle();

  if (!seat) {
    return NextResponse.json({ error: "seat_not_found" }, { status: 404 });
  }
  if (seat.owner_uid !== session.uid || !seat.active) {
    return NextResponse.json({ error: "seat_not_owned" }, { status: 403 });
  }

  const { data: license } = await supabase
    .from("licenses")
    .select("*")
    .eq("id", seat.license_id)
    .maybeSingle();

  if (!license) {
    return NextResponse.json({ error: "license_not_found" }, { status: 404 });
  }

  const now = Date.now() / 1000;
  let tokenBalance = seat.token_balance;
  let tokenPeriodStart = new Date(seat.token_period_start).getTime() / 1000;

  if (typeof reportedTokenBalance === "number" && reportedTokenBalance >= 0) {
    tokenBalance = Math.min(reportedTokenBalance, FREE_TOKEN_ALLOWANCE);
  }

  if (now - tokenPeriodStart >= TOKEN_PERIOD_SECONDS) {
    tokenBalance = FREE_TOKEN_ALLOWANCE;
    tokenPeriodStart = now;
  }

  await supabase
    .from("seats")
    .update({
      token_balance: tokenBalance,
      token_period_start: new Date(tokenPeriodStart * 1000).toISOString(),
      last_issued_at: new Date().toISOString(),
      last_seen_at: new Date().toISOString(),
    })
    .eq("id", seatId);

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
    machine_fingerprint: seat.machine_fingerprint,
    token_balance: license.tier === "ultra" ? -1 : tokenBalance,
    token_period_start: tokenPeriodStart,
  };

  const signed = signEntitlement(payload);
  return NextResponse.json(signed);
}
