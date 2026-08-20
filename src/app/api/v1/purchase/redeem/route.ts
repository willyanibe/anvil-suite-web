import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimit";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const SEAT_LIMITS: Record<string, number> = {
  individual: 1,
  studio: 5,
};

export async function POST(req: NextRequest) {
  const session = await requireAuth(req);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const allowed = await checkRateLimit(`redeem:${session.uid}`);
  if (!allowed) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const { licenseKey } = body as { licenseKey?: string };
  if (!licenseKey) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  const { data: purchase } = await supabase
    .from("purchases")
    .select("*")
    .eq("license_key", licenseKey)
    .maybeSingle();

  if (!purchase) {
    return NextResponse.json({ error: "purchase_not_found" }, { status: 404 });
  }
  if (purchase.redeemed) {
    return NextResponse.json({ error: "already_redeemed" }, { status: 409 });
  }

  const { data: license, error: licenseError } = await supabase
    .from("licenses")
    .insert({
      owner_uid: session.uid,
      license_key: licenseKey,
      tier: purchase.tier,
      seat_type: purchase.seat_type,
      modules: purchase.modules,
      max_seats: SEAT_LIMITS[purchase.seat_type] ?? 1,
      subscription_status: purchase.tier === "ultra" ? "active" : "none",
    })
    .select()
    .single();

  if (licenseError || !license) {
    return NextResponse.json({ error: "license_create_failed" }, { status: 500 });
  }

  await supabase
    .from("purchases")
    .update({ redeemed: true, owner_uid: session.uid })
    .eq("id", purchase.id);

  return NextResponse.json({ license_id: license.id });
}
