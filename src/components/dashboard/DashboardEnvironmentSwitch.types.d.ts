import type {
  PaymentEnvironmentAvailability,
} from "@/lib/payment-environment.types";
import type { PaymentMode } from "@/lib/types";

export interface DashboardEnvironmentSwitchProps {
  environment: PaymentMode;
  availability: PaymentEnvironmentAvailability;
}

export interface EnvironmentResponse {
  environment?: PaymentMode;
  error?: string;
}
