import type { CheckoutCustomData } from "@/lib/checkout-custom-data.types";

export interface BtzpayCheckoutDetails {
  productId: string;
  customAmount?: number;
  custom?: CheckoutCustomData;
  customerEmail: string;
  customerName?: string;
  githubUsername?: string;
  discountCode?: string;
  marketingOptIn: boolean;
}

export interface BtzpayCheckoutButtonProps extends BtzpayCheckoutDetails {
  disabled: boolean;
  label?: string;
}

export interface BtzpayCheckoutResponse {
  orderId?: string;
  paymentUrl?: string;
  qrisString?: string;
  expiredAt?: string;
  totalAmount?: number;
  error?: string;
}
