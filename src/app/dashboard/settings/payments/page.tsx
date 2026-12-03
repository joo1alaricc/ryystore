"use client";

import { useCallback, useEffect, useState } from "react";
import { Alert, Spinner } from "@/components/ui";
import { dashboardPageClass } from "@/components/dashboard/dashboard.styles";
import { BtzpayConnectionCard } from "./BtzpayConnectionCard";
import { PaymentSetupSection } from "./PaymentSetupSection";
import { fetchPaymentProvider } from "./payment-provider.utils";

export default function PaymentsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<
    Record<string, boolean>
  >({});

  const onSandboxStatusChange = useCallback(
    (connected: boolean) =>
      setConnectionStatus((current) => ({ ...current, sandbox: connected })),
    []
  );
  const onLiveStatusChange = useCallback(
    (connected: boolean) =>
      setConnectionStatus((current) => ({ ...current, live: connected })),
    []
  );

  useEffect(() => {
    let active = true;
    void fetchPaymentProvider()
      .catch((loadError) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load payment provider"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        <Spinner className="mr-2 h-5 w-5" /> Loading…
      </div>
    );
  }

  const completedSteps =
    Number(Boolean(connectionStatus.sandbox)) +
    Number(Boolean(connectionStatus.live));
  const progress = Math.round((completedSteps / 2) * 100);

  return (
    <div className={`${dashboardPageClass} !max-w-xl pb-12`}>
      <h1 className="sr-only">Payments</h1>
      <section className="py-8 text-center sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-hover">
          Payment setup
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#333]">
          BTZPay (QRIS)
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#74748f]">
          Semua pembayaran toko ini melalui BTZPay. Kredensial dibaca dari
          environment variable dan tidak disimpan di database.
        </p>

        <div className="mx-auto mt-7 max-w-xl">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-[#333]">
              {completedSteps} of 2 steps complete
            </span>
            <span className="font-semibold text-accent-hover">{progress}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#eeeeF3]">
            <div
              className="h-full rounded-full bg-accent transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {error && (
        <div className="mb-4">
          <Alert>{error}</Alert>
        </div>
      )}

      <section className="ios-card overflow-hidden rounded-2xl border border-[#e8e8ee] bg-white">
        <PaymentSetupSection
          stepNumber={1}
          title="BTZPay sandbox"
          description="Uji checkout dan webhook dengan aman."
          complete={Boolean(connectionStatus.sandbox)}
          defaultOpen={!connectionStatus.sandbox}
        >
          <BtzpayConnectionCard
            mode="sandbox"
            onStatusChange={onSandboxStatusChange}
          />
        </PaymentSetupSection>

        <PaymentSetupSection
          stepNumber={2}
          title="BTZPay live"
          description="Terima pembayaran asli dari pelanggan."
          complete={Boolean(connectionStatus.live)}
        >
          <BtzpayConnectionCard
            mode="live"
            onStatusChange={onLiveStatusChange}
          />
        </PaymentSetupSection>
      </section>
    </div>
  );
}
