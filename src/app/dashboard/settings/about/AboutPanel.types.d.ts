import type { AppAboutStatus } from "@/lib/app-about.types";
import type { StoreBackupImportResult } from "@/lib/store-backup.types";

export interface AboutPanelProps {
  status: AppAboutStatus;
}

export interface AboutBackupImportResponse
  extends Partial<StoreBackupImportResult> {
  error?: string;
}
