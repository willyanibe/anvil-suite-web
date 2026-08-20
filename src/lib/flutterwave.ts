interface InitializePaymentInput {
  amount: number;
  currency: string;
  email: string;
  uid: string;
  redirectUrl: string;
}

interface FlutterwaveInitResponse {
  status: string;
  data?: { link: string };
  message?: string;
}

export async function initializeFlutterwavePayment(
  input: InitializePaymentInput
): Promise<{ link: string } | { error: string }> {
  const secretKey = process.env.FLUTTERWAVE_SECRET_KEY;
  if (!secretKey) {
    return { error: "flutterwave_not_configured" };
  }

  const txRef = `anvil_${input.uid}_${Date.now()}`;

  const res = await fetch("https://api.flutterwave.com/v3/payments", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tx_ref: txRef,
      amount: input.amount,
      currency: input.currency,
      redirect_url: input.redirectUrl,
      customer: { email: input.email },
      meta: { uid: input.uid },
      customizations: { title: "Anvil Suite" },
    }),
  });

  const json = (await res.json()) as FlutterwaveInitResponse;
  if (json.status !== "success" || !json.data?.link) {
    return { error: json.message || "checkout_init_failed" };
  }

  return { link: json.data.link };
}

export interface VerifiedTransaction {
  id: number;
  status: string;
  currency: string;
  amount: number;
  customer: { id: number; email: string };
  meta: { uid?: string } | null;
}

interface FlutterwaveVerifyResponse {
  status: string;
  data?: VerifiedTransaction;
  message?: string;
}

export async function verifyFlutterwaveTransaction(
  transactionId: string
): Promise<{ transaction: VerifiedTransaction } | { error: string }> {
  const secretKey = process.env.FLUTTERWAVE_SECRET_KEY;
  if (!secretKey) {
    return { error: "flutterwave_not_configured" };
  }

  const res = await fetch(
    `https://api.flutterwave.com/v3/transactions/${transactionId}/verify`,
    {
      headers: { Authorization: `Bearer ${secretKey}` },
    }
  );

  const json = (await res.json()) as FlutterwaveVerifyResponse;
  if (json.status !== "success" || !json.data) {
    return { error: json.message || "verify_failed" };
  }

  return { transaction: json.data };
}