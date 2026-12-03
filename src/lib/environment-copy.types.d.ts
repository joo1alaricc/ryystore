import type { PaymentMode } from "./types";

export type EnvironmentCopyKind = "products" | "customers" | "campaigns";

export interface CopyEnvironmentRecordsInput {
  userId: string;
  storeId: string;
  sourceEnvironment: PaymentMode;
  targetEnvironment: PaymentMode;
  kind: EnvironmentCopyKind;
  ids: string[];
}

export interface CopyEnvironmentRecordsResult {
  copied: number;
  skipped: number;
}
