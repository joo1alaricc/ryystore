// Entry for Wrangler (`wrangler.jsonc` → main).
// Imports `.open-next/worker.js`, which OpenNext generates after `next build`.
// This file is excluded from tsconfig so Next typechecking does not require that file yet.
import handler from "./.open-next/worker.js";
import { generateBiweeklyAffiliatePayoutReports } from "./src/worker/affiliate-payout-reports";
import { processCheckoutReminders } from "./src/worker/checkout-reminders";
import { processScheduledEmailCampaigns } from "./src/worker/email-campaigns";
import {
  adminDeniedResponse,
  isAdminIpAllowed,
  isAdminPath,
} from "./src/lib/admin-ip";
import { getStoreDomainRedirect } from "./store-domain-redirect";

export default {
  async fetch(request, env, context) {
    // Admin area is reachable only from allow-listed IPs.
    const { pathname } = new URL(request.url);
    if (isAdminPath(pathname)) {
      const extra = (env as unknown as { ADMIN_ALLOWED_IPS?: string })
        .ADMIN_ALLOWED_IPS;
      if (!isAdminIpAllowed(request.headers, extra)) {
        return adminDeniedResponse(pathname);
      }
    }
    const redirect = await getStoreDomainRedirect(request, env.DB);
    return redirect || handler.fetch(request, env, context);
  },
  scheduled(_event, env, context) {
    context.waitUntil(
      Promise.all([
        generateBiweeklyAffiliatePayoutReports(env.DB).then((result) => {
          console.info("Biweekly affiliate payout reports generated", result);
        }),
        processCheckoutReminders(env).then((result) => {
          console.info("Abandoned checkout reminders processed", result);
        }),
        processScheduledEmailCampaigns(env).then((result) => {
          console.info("Scheduled email campaigns processed", result);
        }),
      ]),
    );
  },
} satisfies ExportedHandler<CloudflareEnv>;

export {
  BucketCachePurge,
  DOQueueHandler,
  DOShardedTagCache,
} from "./.open-next/worker.js";
