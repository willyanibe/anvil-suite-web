import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(req: NextRequest) {
  const session = await requireAuth(req);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();

  const { data: licenses, error: licensesError } = await supabase
    .from("licenses")
    .select("*")
    .eq("owner_uid", session.uid);

  if (licensesError) {
    return NextResponse.json(
      { error: "licenses_query_failed", detail: licensesError.message },
      { status: 500 }
    );
  }

  const result = await Promise.all(
    (licenses || []).map(async (license) => {
      const { data: seats } = await supabase
        .from("seats")
        .select("*")
        .eq("license_id", license.id);

      return {
        license_id: license.id,
        license_key: license.license_key,
        tier: license.tier,
        modules: license.modules,
        seat_type: license.seat_type,
        max_seats: license.max_seats,
        subscription_status: license.subscription_status,
        subscription_renews_at: license.subscription_renews_at
          ? new Date(license.subscription_renews_at).getTime() / 1000
          : null,
        seats: (seats || []).map((seat) => ({
          seat_id: seat.id,
          machine_fingerprint: seat.machine_fingerprint,
          active: seat.active,
          token_balance: seat.token_balance,
          token_period_start: new Date(seat.token_period_start).getTime() / 1000,
          last_seen_at: new Date(seat.last_seen_at).getTime() / 1000,
        })),
      };
    })
  );

  return NextResponse.json({ licenses: result });
}