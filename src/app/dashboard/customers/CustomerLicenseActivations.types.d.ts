import type { LicenseAuthorityActivation } from "@/lib/license-activation.types";

export interface CustomerLicenseActivationsProps {
  licenseId: string;
  seatLimit: number | null;
  initialActivations: LicenseAuthorityActivation[];
}
