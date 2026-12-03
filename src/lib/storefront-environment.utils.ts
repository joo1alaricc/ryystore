import type { PaymentMode } from "./types";

export function resolveStorefrontEnvironment(
  _sellerId: string,
  sellerEnvironment: PaymentMode,
  _viewerId?: string,
): PaymentMode {
  return sellerEnvironment;
}
