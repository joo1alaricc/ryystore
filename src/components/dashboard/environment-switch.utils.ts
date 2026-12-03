import type { PaymentMode } from "@/lib/types";

export function getNextEnvironment(environment: PaymentMode): PaymentMode {
  return environment === "live" ? "sandbox" : "live";
}

export function getUnavailableEnvironmentMessage(
  environment: PaymentMode
): string {
  return environment === "live"
    ? "Set kredensial BTZPay before enabling Live mode."
    : "Set kredensial BTZPay before enabling Test mode.";
}

export function getActiveEnvironmentError(
  environment: PaymentMode,
  isAvailable: boolean
): string | null {
  return isAvailable ? null : getUnavailableEnvironmentMessage(environment);
}
