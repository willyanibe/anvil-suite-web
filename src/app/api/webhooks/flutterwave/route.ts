import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { generateLicenseKey } from "@/lib/licenseKey";
import { ALL_MODULES, ModuleId, SeatType, Tier } from "@/lib/types";

const SEAT_LIMITS: Record<SeatType, number> = {
  individual: 1,
  studio: 5,
};

interface FlutterwaveEvent {
  event: string;
  data: {
    id: number;
    tx_ref: string;
    flw_ref: string;
    status: string;
    amount: number;
    currency: string;
    customer: { id: number; email: string };
    plan?: number;
    payment_type?: string;
    meta?: { uid?: string };
  };
}

function tierFromEvent(): { tier: Tier; modules: ModuleId[] } {
  return { tier: "ultra", modules: ALL_MODULES };
}

export async function POST(req: NextRequest) {
  const signature = req.headers.get("verif-hash");
  const expected = process.env.FLUTTERWAVE_WEBHOOK_SECRET;

  if (!signature || !expected || signature !== expected) {
    return NextResponse.json({ error: "invalid_signature" }, { status: 401 });
  }

  const evt = (await req.json()) as FlutterwaveEvent;

  if (evt.event !== "charge.completed" || evt.data.status !== "successful") {
    return NextResponse.json({ received: true, skipped: true });
  }

  const supabase = getSupabaseAdmin();

  const { data: existing } = await supabase
    .from("purchases")
    .select("id")
    .eq("external_receipt_id", String(evt.data.id))
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  const { tier, modules } = tierFromEvent();
  const licenseKey = generateLicenseKey();
  const seatType: SeatType = "individual";
  const uid = evt.data.meta?.uid || null;

  await supabase.from("purchases").insert({
    owner_uid: uid,
    source: "flutterwave",
    external_receipt_id: String(evt.data.id),
    tier,
    seat_type: seatType,
    modules,
    license_key: licenseKey,
    redeemed: Boolean(uid),
  });

  if (uid) {
    await supabase.from("licenses").insert({
      owner_uid: uid,
      license_key: licenseKey,
      tier,
      seat_type: seatType,
      modules,
      max_seats: SEAT_LIMITS[seatType],
      subscription_status: tier === "ultra" ? "active" : "none",
      flutterwave_customer_id: String(evt.data.customer.id),
    });
  }

  return NextResponse.json({ received: true });
}