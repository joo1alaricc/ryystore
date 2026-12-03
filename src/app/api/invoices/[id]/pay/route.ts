import { NextResponse } from "next/server";
import { getCustomerSession } from "@/lib/customer-auth";
import { findOrderById } from "@/lib/db";
import { getInvoicePayPath, isInvoicePayable } from "@/lib/invoices";
import { getRuntimeAbsoluteUrl } from "@/lib/runtime-env";

/** Sends the customer to the gateway page that settles an unpaid invoice. */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const invoiceUrl = await getRuntimeAbsoluteUrl(`/invoices/${encodeURIComponent(id)}`, request.url);
  const customer = await getCustomerSession();
  const order = await findOrderById(id);
  if (
    !customer ||
    !order ||
    customer.email.trim().toLowerCase() !== order.customerEmail.trim().toLowerCase() ||
    !isInvoicePayable(order.status)
  ) {
    return NextResponse.redirect(invoiceUrl);
  }

  // Start a fresh BTZPay checkout for the unpaid order.
  const path = await getInvoicePayPath(order);
  if (!path) return NextResponse.redirect(invoiceUrl);
  const checkoutUrl = new URL(await getRuntimeAbsoluteUrl(path, request.url));
  checkoutUrl.searchParams.set("email", order.customerEmail);
  return NextResponse.redirect(checkoutUrl);
}
