import type { PaymentMode } from "./types";

export interface CreateAccountInput {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  environment: PaymentMode;
  createdAt: string;
}
