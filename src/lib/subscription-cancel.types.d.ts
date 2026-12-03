import type { PaymentMode } from "./types";

export type SubscriptionCancelSource = "customer" | "api" | "mcp";

export interface CancelSubscriptionInput {
  id: string;
  userId: string;
  environment: PaymentMode;
  source: SubscriptionCancelSource;
  requestUrl?: string;
}
