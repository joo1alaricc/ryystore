import type { EnvironmentCopyKind } from "@/lib/environment-copy.types";
import type { PaymentMode } from "@/lib/types";

export interface EnvironmentCopyMenuProps {
  kind: EnvironmentCopyKind;
  selectedIds: string[];
  environment: PaymentMode;
  onCopied?(): void | Promise<void>;
}

export interface EnvironmentCopyResponse {
  copied?: number;
  skipped?: number;
  error?: string;
}
