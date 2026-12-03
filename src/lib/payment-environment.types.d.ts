import type { PaymentMode } from "./types";

export type PaymentEnvironmentAvailability = Record<PaymentMode, boolean>;

export interface PaymentEnvironmentState {
  active: PaymentMode;
  availability: PaymentEnvironmentAvailability;
}
