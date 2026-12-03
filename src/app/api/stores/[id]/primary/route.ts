import { getSessionUser } from "@/lib/auth";
import { setPrimaryStore } from "@/lib/stores";
import { jsonError } from "@/lib/utils";
import type { PrimaryStoreRouteProps } from "./route.types";

export async function POST(
  _request: Request,
  { params }: PrimaryStoreRouteProps,
) {
  const user = await getSessionUser();
  if (!user) return jsonError("Unauthorized", 401);
  const { id } = await params;
  const store = await setPrimaryStore(id, user.id);
  return store
    ? Response.json({ store })
    : jsonError("Store not found", 404);
}
