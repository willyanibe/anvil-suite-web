import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimit";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  const session = await requireAuth(req);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const allowed = await checkRateLimit(`deactivate:${session.uid}`);
  if (!allowed) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const { seatId } = body as { seatId?: string };
  if (!seatId) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  const { data: seat } = await supabase.from("seats").select("*").eq("id", seatId).maybeSingle();

  if (!seat) {
    return NextResponse.json({ error: "seat_not_found" }, { status: 404 });
  }
  if (seat.owner_uid !== session.uid) {
    return NextResponse.json({ error: "seat_not_owned" }, { status: 403 });
  }

  await supabase
    .from("seats")
    .update({ active: false, last_seen_at: new Date().toISOString() })
    .eq("id", seatId);

  return NextResponse.json({
    seat_id: seatId,
    token_balance: seat.token_balance,
    token_period_start: new Date(seat.token_period_start).getTime() / 1000,
  });
}
