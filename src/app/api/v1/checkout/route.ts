import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimit";
import { initializeFlutterwavePayment } from "@/lib/flutterwave";

const ULTRA_PRICE_NGN = 15000;

export async function POST(req: NextRequest) {
  const session = await requireAuth(req);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const allowed = await checkRateLimit(`checkout:${session.uid}`);
  if (!allowed) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin;

  const body = await req.json().catch(() => ({}));
  const email = body.email as string | undefined;
  if (!email) {
    return NextResponse.json({ error: "missing_email" }, { status: 400 });
  }

  const result = await initializeFlutterwavePayment({
    amount: ULTRA_PRICE_NGN,
    currency: "NGN",
    email,
    uid: session.uid,
    redirectUrl: `${appUrl}/dashboard?checkout=success`,
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json({ link: result.link });
}
