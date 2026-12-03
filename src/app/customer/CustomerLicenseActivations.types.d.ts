import type { LicenseAuthorityActivation } from "@/lib/license-activation.types";

export interface CustomerLicenseActivationsProps {
  orderId: string;
  environment?: "live" | "sandbox";
  seatLimit: number | null;
  initialActivations: LicenseAuthorityActivation[];
}

export interface CustomerLicenseActivationResponse {
  activations?: LicenseAuthorityActivation[];
  error?: string;
}
