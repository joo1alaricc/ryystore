import type { PaymentMode } from "./types";
import type { CheckoutCustomData } from "./checkout-custom-data.types";

export interface ScheduleCheckoutReminderInput {
  userId: string;
  storeId: string;
  productId: string;
  productSlug: string;
  environment: PaymentMode;
  customerEmail: string;
  customerName?: string;
  productName: string;
  requestUrl: string;
  customAmount?: string;
  custom?: CheckoutCustomData;
}
