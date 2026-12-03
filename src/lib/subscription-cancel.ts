import "server-only";

import { findFeatureRecord, updateFeatureRecord } from "./feature-records";
import { notifySubscriptionUpdated } from "./notification-events";
import {
  isCancellableSubscriptionStatus,
  isTerminalSubscriptionStatus,
} from "./subscription-cancel.utils";
import { sendSubscriptionStatusEmail } from "./transactional-emails";
import type { FeatureRecord } from "./feature-records.types";
import type {
  CancelSubscriptionInput,
  SubscriptionCancelSource,
} from "./subscription-cancel.types";

export class SubscriptionCancelError extends Error {
  constructor(
    message: string,
    readonly status: 404 | 409 | 502,
  ) {
    super(message);
    this.name = "SubscriptionCancelError";
  }
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * Marks a subscription record cancelled. Already-cancelled records are returned unchanged, so retries are
 * safe. Ownership must be checked by the caller.
 */
export async function cancelSubscriptionRecord(
  record: FeatureRecord,
  input: { source: SubscriptionCancelSource; requestUrl?: string },
): Promise<FeatureRecord> {
  if (record.feature !== "subscriptions") {
    throw new SubscriptionCancelError("Subscription not found", 404);
  }
  if (isTerminalSubscriptionStatus(record.status)) return record;
  if (!isCancellableSubscriptionStatus(record.status)) {
    throw new SubscriptionCancelError(
      `A ${record.status.replaceAll("_", " ")} subscription cannot be cancelled`,
      409,
    );
  }

  const updated = await updateFeatureRecord(record.id, record.userId, {
    status: "cancelled",
    data: {
      ...record.data,
      cancelledAt: new Date().toISOString(),
      cancelledBy: input.source,
    },
  });
  if (!updated) throw new SubscriptionCancelError("Subscription not found", 404);

  await notifySubscriptionUpdated(
    record.userId,
    updated,
    `subscription-status:${updated.id}:cancelled`,
  );
  await sendSubscriptionStatusEmail({
    subscription: updated,
    status: "cancelled",
    requestUrl: input.requestUrl,
  });
  return updated;
}

/** Cancels one of `userId`'s subscriptions in `environment` (API key / MCP). */
export async function cancelSubscriptionForOwner(
  input: CancelSubscriptionInput,
): Promise<FeatureRecord> {
  const record = await findFeatureRecord(input.id, input.userId);
  if (
    !record ||
    record.feature !== "subscriptions" ||
    record.environment !== input.environment
  ) {
    throw new SubscriptionCancelError("Subscription not found", 404);
  }
  return cancelSubscriptionRecord(record, {
    source: input.source,
    requestUrl: input.requestUrl,
  });
}

/** Cancels a subscription on behalf of the customer who owns `email`. */
export async function cancelSubscriptionForCustomer(input: {
  id: string;
  email: string;
  requestUrl?: string;
}): Promise<FeatureRecord> {
  const record = await findFeatureRecord(input.id);
  // Same error for "missing" and "someone else's" so ids cannot be probed.
  if (
    !record ||
    record.feature !== "subscriptions" ||
    (record.subtitle || "").toLowerCase() !== input.email.trim().toLowerCase()
  ) {
    throw new SubscriptionCancelError("Subscription not found", 404);
  }
  return cancelSubscriptionRecord(record, {
    source: "customer",
    requestUrl: input.requestUrl,
  });
}

export function toSubscriptionCancelResponse(error: unknown): Response {
  if (error instanceof SubscriptionCancelError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  return Response.json(
    { error: "Could not cancel the subscription" },
    { status: 500 },
  );
}
