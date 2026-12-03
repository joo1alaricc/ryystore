import "server-only";

import { getBtzpayCredentials } from "./payment-credentials";
import type { PaymentMode } from "./types";
import type { PaymentEnvironmentState } from "./payment-environment.types";

/** BTZPay uses one API key for both modes, so both environments share availability. */
export async function getPaymentEnvironmentState(
  userId: string,
  active: PaymentMode,
  storeId?: string
): Promise<PaymentEnvironmentState> {
  const connected = Boolean(await getBtzpayCredentials(userId, active, storeId));
  return { active, availability: { sandbox: connected, live: connected } };
}
