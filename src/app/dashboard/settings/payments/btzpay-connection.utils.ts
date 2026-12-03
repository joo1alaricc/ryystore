import type { PaymentMode } from "@/lib/types";
import type { BtzpayConnectionResponse } from "./page.types";

export async function fetchBtzpayConnection(
  mode: PaymentMode
): Promise<BtzpayConnectionResponse> {
  const response = await fetch(`/api/payments/btzpay/connect?mode=${mode}`);
  const data = (await response.json()) as BtzpayConnectionResponse;
  if (!response.ok) throw new Error(data.error || "BTZPay request failed");
  return data;
}
