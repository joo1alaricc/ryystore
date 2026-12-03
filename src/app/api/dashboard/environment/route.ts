import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import {
  updateUser,
} from "@/lib/db";
import { getBtzpayCredentials } from "@/lib/payment-credentials";
import { jsonError } from "@/lib/utils";

const environmentSchema = z.object({
  environment: z.enum(["sandbox", "live"]),
});

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return jsonError("Unauthorized", 401);

  const parsed = environmentSchema.safeParse(await req.json());
  if (!parsed.success) return jsonError("Invalid environment");

  const { environment } = parsed.data;
  const connection = await getBtzpayCredentials(
    user.id,
    environment,
    user.activeStoreId
  );
  if (!connection) {
    return jsonError(
      "BTZPay credentials are required before switching environments.",
      409
    );
  }

  await updateUser(user.id, { environment });
  return Response.json({ environment });
}
