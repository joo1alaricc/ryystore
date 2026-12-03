import type { PaymentMode } from "@/lib/types";
import type { ReactNode } from "react";

export interface PaymentProviderResponse {
  provider: "btzpay";
  error?: string;
}

export interface BtzpayConnectionResponse {
  connected: boolean;
  mode: PaymentMode;
  connectedAt?: string;
  webhookUrl?: string;
  requiredEnvVars?: string[];
  configuredEnvVars?: string[];
  missingEnvVars?: string[];
  error?: string;
}

export interface BtzpayConnectionCardProps {
  mode: PaymentMode;
  onStatusChange?(connected: boolean): void;
}

export interface PaymentSetupSectionProps {
  stepNumber: number;
  title: string;
  description: string;
  complete: boolean;
  defaultOpen?: boolean;
  children: ReactNode;
}
