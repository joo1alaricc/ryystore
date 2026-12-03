import type {
  PaymentEnvironmentAvailability,
} from "@/lib/payment-environment.types";
import type { PaymentMode } from "@/lib/types";
import type { Store } from "@/lib/types";

export interface DashboardNavProps {
  storeName: string;
  stores: Store[];
  activeStoreId: string;
  userName: string;
  environment: PaymentMode;
  environmentAvailability: PaymentEnvironmentAvailability;
  setupProgress: number;
  affiliatesEnabled: boolean;
  emailCampaignsEnabled: boolean;
  analyticsEnabled: boolean;
}

export interface DashboardFeatureVisibility {
  affiliatesEnabled: boolean;
  emailCampaignsEnabled: boolean;
  analyticsEnabled: boolean;
}

export type DashboardNavGroupId =
  | "store"
  | "email"
  | "affiliates"
  | "settings";

export interface DashboardNavItem {
  href: string;
  label: string;
  exact?: boolean;
}

export interface DashboardNavGroupConfig {
  id: DashboardNavGroupId;
  label: string;
  defaultOpen?: boolean;
  items: DashboardNavItem[];
}
