import type { PaymentProviderResponse } from "./page.types";

export async function fetchPaymentProvider(): Promise<PaymentProviderResponse> {
  const response = await fetch("/api/payments/provider");
  const data = (await response.json()) as PaymentProviderResponse;
  if (!response.ok) throw new Error(data.error || "Could not load payment provider");
  return data;
}
