import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { verifyFlutterwaveTransaction } from "@/lib/flutterwave";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { generateLicenseKey } from "@/lib/licenseKey";
import { ALL_MODULES, SeatType } from "@/lib/types";

const SEAT_LIMITS: Record<SeatType, number> = {
  individual: 1,
  studio: 5,
};

export async function POST(req: NextRequest) {
  const session = await requireAuth(req);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const transactionId = body.transactionId as string | undefined;
  if (!transactionId) {
    return NextResponse.json({ error: "missing_transaction_id" }, { status: 400 });
  }

  const result = await verifyFlutterwaveTransaction(transactionId);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  const { transaction } = result;

  if (transaction.status !== "successful") {
    return NextResponse.json({ error: "transaction_not_successful" }, { status: 400 });
  }

  if (transaction.meta?.uid !== session.uid) {
    return NextResponse.json({ error: "transaction_owner_mismatch" }, { status: 403 });
  }

  const supabase = getSupabaseAdmin();

  const { data: existing, error: existingError } = await supabase
    .from("purchases")
    .select("id, redeemed, owner_uid")
    .eq("external_receipt_id", String(transaction.id))
    .maybeSingle();

  if (existingError) {
    return NextResponse.json(
      { error: "purchases_lookup_failed", detail: existingError.message },
      { status: 500 }
    );
  }

  if (existing?.redeemed) {
    return NextResponse.json({ confirmed: true, already_processed: true });
  }

  const tier = "ultra" as const;
  const seatType: SeatType = "individual";
  const modules = ALL_MODULES;
  const licenseKey = generateLicenseKey();

  if (existing) {
    const { error: updateError } = await supabase
      .from("purchases")
      .update({ redeemed: true, owner_uid: session.uid })
      .eq("id", existing.id);
    if (updateError) {
      return NextResponse.json(
        { error: "purchase_update_failed", detail: updateError.message },
        { status: 500 }
      );
    }
  } else {
    const { error: insertPurchaseError } = await supabase.from("purchases").insert({
      owner_uid: session.uid,
      source: "flutterwave",
      external_receipt_id: String(transaction.id),
      tier,
      seat_type: seatType,
      modules,
      license_key: licenseKey,
      redeemed: true,
    });
    if (insertPurchaseError) {
      return NextResponse.json(
        { error: "purchase_insert_failed", detail: insertPurchaseError.message },
        { status: 500 }
      );
    }
  }

  const { data: existingLicense, error: licenseLookupError } = await supabase
    .from("licenses")
    .select("id")
    .eq("owner_uid", session.uid)
    .eq("flutterwave_customer_id", String(transaction.customer.id))
    .maybeSingle();

  if (licenseLookupError) {
    return NextResponse.json(
      { error: "license_lookup_failed", detail: licenseLookupError.message },
      { status: 500 }
    );
  }

  if (!existingLicense) {
    const { error: insertLicenseError } = await supabase.from("licenses").insert({
      owner_uid: session.uid,
      license_key: licenseKey,
      tier,
      seat_type: seatType,
      modules,
      max_seats: SEAT_LIMITS[seatType],
      subscription_status: "active",
      flutterwave_customer_id: String(transaction.customer.id),
    });
    if (insertLicenseError) {
      return NextResponse.json(
        { error: "license_insert_failed", detail: insertLicenseError.message },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ confirmed: true });
}