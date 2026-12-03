import type { PaymentMode } from "./types";

export interface BtzpayCredentialConfig {
  apiKey: string;
  webhookSecret?: string;
  fee?: number;
  mode: PaymentMode;
}
