import type { FeatureRecord } from "./feature-records.types";
import type { PaymentMode } from "./types";

export interface CampaignRecipient {
  email: string;
  name?: string;
  subscriberId?: string;
}

export interface CampaignRecipientContext {
  userId: string;
  storeId: string;
  environment: PaymentMode;
  campaign: FeatureRecord;
}

export interface CampaignRecipientPreview {
  recipients: CampaignRecipient[];
  counts: Record<string, number>;
}
