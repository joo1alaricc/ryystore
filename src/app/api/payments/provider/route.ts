import { getSessionUser } from "@/lib/auth";
import { getStoreById, updateStore } from "@/lib/stores";
import { jsonError } from "@/lib/utils";

// BTZPay (QRIS) is the only payment method. The store row is kept in sync so
// existing records and the checkout lookup always resolve to "btzpay".
export async function GET() {
  const user = await getSessionUser();
  if (!user) return jsonError("Unauthorized", 401);
  const store = await getStoreById(user.activeStoreId, user.id);
  if (!store) return jsonError("Store not found", 404);
  if (store.paymentGateway !== "btzpay") {
    await updateStore(user.activeStoreId, user.id, { paymentGateway: "btzpay" });
  }
  return Response.json({ provider: "btzpay" });
}
