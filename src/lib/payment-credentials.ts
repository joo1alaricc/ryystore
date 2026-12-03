import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getDb } from "@/db";
import { users as usersTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { PaymentMode } from "./types";
import type { BtzpayCredentialConfig } from "./payment-credentials.types";

/** BTZPay uses one payment-method API key and a secret token for the callback URL. */
const btzpayEnvKeys = {
  apiKey: "BTZPAY_APIKEY",
  webhookSecret: "BTZPAY_WEBHOOK_SECRET",
  fee: "BTZPAY_FEE",
} as const;

export function getBtzpayRequiredEnvKeys(): string[] {
  return [btzpayEnvKeys.apiKey, btzpayEnvKeys.webhookSecret];
}

async function readEnvValue(key: string): Promise<string | undefined> {
  let cloudflareEnvironment: Record<string, unknown> = {};
  try {
    const { env } = await getCloudflareContext({ async: true });
    cloudflareEnvironment = env as unknown as Record<string, unknown>;
  } catch {
    cloudflareEnvironment = {};
  }
  const processValue = process.env[key]?.trim();
  const cloudflareValue = cloudflareEnvironment[key];
  return (
    processValue ||
    (typeof cloudflareValue === "string"
      ? cloudflareValue.trim() || undefined
      : undefined)
  );
}

async function resolveMode(
  userId: string,
  mode?: PaymentMode
): Promise<PaymentMode> {
  if (mode === "sandbox" || mode === "live") return mode;
  const db = await getDb();
  const user = await db.query.users.findFirst({
    columns: { environment: true },
    where: eq(usersTable.id, userId),
  });
  return user?.environment ?? "sandbox";
}

export async function getBtzpayCredentials(
  userId: string,
  mode?: PaymentMode,
  _storeId?: string
): Promise<BtzpayCredentialConfig | undefined> {
  const selectedMode = await resolveMode(userId, mode);
  const [apiKey, webhookSecret, fee] = await Promise.all([
    readEnvValue(btzpayEnvKeys.apiKey),
    readEnvValue(btzpayEnvKeys.webhookSecret),
    readEnvValue(btzpayEnvKeys.fee),
  ]);
  if (!apiKey) return undefined;
  const parsedFee = fee === undefined ? NaN : Number(fee);
  return {
    apiKey,
    webhookSecret,
    fee: Number.isFinite(parsedFee) ? parsedFee : undefined,
    mode: selectedMode,
  };
}

export async function getBtzpayEnvStatus(): Promise<{
  credentialsConfigured: boolean;
  webhookSecretConfigured: boolean;
  configuredEnvVars: string[];
  missingEnvVars: string[];
}> {
  const [apiKey, webhookSecret] = await Promise.all([
    readEnvValue(btzpayEnvKeys.apiKey),
    readEnvValue(btzpayEnvKeys.webhookSecret),
  ]);
  const configured = [
    [btzpayEnvKeys.apiKey, Boolean(apiKey)],
    [btzpayEnvKeys.webhookSecret, Boolean(webhookSecret)],
  ] as const;
  return {
    credentialsConfigured: Boolean(apiKey),
    webhookSecretConfigured: Boolean(webhookSecret),
    configuredEnvVars: configured.filter(([, ok]) => ok).map(([n]) => n),
    missingEnvVars: configured.filter(([, ok]) => !ok).map(([n]) => n),
  };
}
