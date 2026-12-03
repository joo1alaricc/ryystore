import type {
  CompleteFreePurchaseInput,
  CompleteFreePurchaseResponse,
  DiscountPreviewResponse,
} from "./CheckoutClient.types";
import type { CheckoutCustomData } from "@/lib/checkout-custom-data.types";

export function isValidCheckoutEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export async function fetchDiscountPreview(
  productId: string,
  code: string,
  customAmount?: number,
  custom?: CheckoutCustomData,
): Promise<DiscountPreviewResponse> {
  const response = await fetch("/api/checkout/discount", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, code, customAmount, custom }),
  });
  const data = (await response.json()) as DiscountPreviewResponse & {
    error?: string;
  };
  if (!response.ok) {
    throw new Error(data.error || "Discount code is invalid");
  }
  return data;
}

export async function trackAffiliateVisit(
  productId: string,
  ref: string,
): Promise<void> {
  try {
    await fetch("/api/affiliate/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, ref }),
    });
  } catch {
    // Attribution tracking is best-effort and must never block checkout.
  }
}

export async function completeFreePurchase(
  input: CompleteFreePurchaseInput
): Promise<CompleteFreePurchaseResponse> {
  const response = await fetch("/api/checkout/complete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = (await response.json()) as CompleteFreePurchaseResponse & {
    error?: string;
  };
  if (!response.ok) {
    throw new Error(data.error || "Could not complete purchase");
  }
  return data;
}
