"use client";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  Download01Icon,
  Tick02Icon,
  Upload01Icon,
} from "@hugeicons/core-free-icons";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Alert, Button } from "@/components/ui";
import type { AboutPanelProps } from "./AboutPanel.types";
import {
  downloadAboutBackup,
  uploadAboutBackup,
} from "./about-backup.utils";

export function AboutPanel({ status }: AboutPanelProps) {
  const router = useRouter();
  const [backupFile, setBackupFile] = useState<File | null>(null);
  const [preserveIds, setPreserveIds] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [backupMessage, setBackupMessage] = useState<{
    variant: "error" | "success" | "info";
    text: string;
  } | null>(null);
  const missing = status.configurations.filter((item) => !item.configured);
  const missingRequired = missing.filter((item) => item.required);

  async function exportBackup() {
    setExporting(true);
    setBackupMessage(null);
    try {
      await downloadAboutBackup();
      setBackupMessage({ variant: "success", text: "Store backup downloaded." });
    } catch (error) {
      setBackupMessage({
        variant: "error",
        text: error instanceof Error ? error.message : "Could not export store data",
      });
    } finally {
      setExporting(false);
    }
  }

  async function importBackup() {
    if (!backupFile) return;
    if (
      preserveIds &&
      !window.confirm(
        "Preserving IDs will update existing records that have matching IDs. Continue?",
      )
    ) {
      return;
    }
    setImporting(true);
    setBackupMessage(null);
    try {
      const result = await uploadAboutBackup(backupFile, preserveIds);
      setBackupMessage({
        variant: "success",
        text: `Imported ${result.products || 0} products, ${result.orders || 0} orders, ${result.featureRecords || 0} feature records, and ${result.customers || 0} customer accounts into the current store${result.reusedCustomers ? ` (${result.reusedCustomers} existing customers reused)` : ""}.`,
      });
      router.refresh();
    } catch (error) {
      setBackupMessage({
        variant: "error",
        text: error instanceof Error ? error.message : "Could not import backup",
      });
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="ios-card rounded-2xl border border-[#e8e8ee] bg-white p-5 sm:p-6">
        <p className="text-sm font-semibold">RYY STORE version</p>
        <p className="mt-2 text-3xl font-semibold tracking-[-0.04em]">
          v{status.version}
        </p>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#e8e8ee] bg-white">
        <div className="border-b border-[#e8e8ee] px-5 py-5 sm:px-6">
          <h3 className="font-semibold">Store record transfer</h3>
          <p className="mt-1 text-sm leading-6 text-[#85859d]">
            Export or import the current store’s products, orders, customers, pages,
            campaigns, subscriptions, discounts, and affiliate records.
          </p>
        </div>
        <div className="grid gap-0 md:grid-cols-2">
          <div className="border-b border-[#e8e8ee] p-5 sm:p-6 md:border-b-0 md:border-r">
            <p className="text-sm font-semibold">Export data</p>
            <p className="mt-2 text-sm leading-6 text-[#85859d]">
              Downloads the current store’s records as portable JSON. The store itself, payment credentials, API keys,
              access tokens are excluded. The file contains
              customer personal data and password hashes, so store it securely.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              disabled={exporting}
              onClick={() => void exportBackup()}
            >
              <HugeiconsIcon icon={Download01Icon} size={16} />
              {exporting ? "Exporting…" : "Download backup"}
            </Button>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-sm font-semibold">Import data</p>
            <p className="mt-2 text-sm leading-6 text-[#85859d]">
              Imports into the current store. All store references are reassigned to
              the current store ID, and all records use the currently selected test or
              live mode. Product file metadata and URLs are preserved, but R2 file
              binaries are not embedded in the JSON backup.
            </p>
            <label className="mt-4 block text-sm font-medium text-[#3f3f49]">
              Backup file
              <input
                type="file"
                accept="application/json,.json"
                className="mt-2 block w-full rounded-xl border border-[#dedee6] bg-white px-3 py-2 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#f4f4f7] file:px-3 file:py-2 file:text-sm file:font-semibold"
                onChange={(event) => setBackupFile(event.target.files?.[0] || null)}
              />
            </label>
            <label className="mt-4 flex items-start gap-3 text-sm text-[#696978]">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-[#cfcfd8]"
                checked={preserveIds}
                onChange={(event) => setPreserveIds(event.target.checked)}
              />
              <span>
                <span className="block font-semibold text-[#3f3f49]">Preserve IDs</span>
                Preserve product, order, customer, and feature-record IDs and update
                matching records. The store ID always remains the current store ID.
                Leave this off to generate new record IDs and product slugs.
              </span>
            </label>
            <Button
              type="button"
              className="mt-4"
              disabled={!backupFile || importing}
              onClick={() => void importBackup()}
            >
              <HugeiconsIcon icon={Upload01Icon} size={16} />
              {importing ? "Importing…" : "Import backup"}
            </Button>
          </div>
        </div>
        {backupMessage && (
          <div className="border-t border-[#e8e8ee] p-5 sm:px-6">
            <Alert variant={backupMessage.variant}>{backupMessage.text}</Alert>
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#e8e8ee] bg-white">
        <div className="border-b border-[#e8e8ee] px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold">Configuration</h3>
              <p className="mt-1 text-sm text-[#85859d]">
                Secret values are never displayed—only whether they are available.
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                missingRequired.length
                  ? "bg-red-50 text-red-700"
                  : missing.length
                    ? "bg-amber-50 text-amber-700"
                    : "bg-emerald-50 text-emerald-700"
              }`}
            >
              {missing.length ? `${missing.length} missing` : "All configured"}
            </span>
          </div>
        </div>
        <div>
          {status.configurations.map((item) => (
            <div
              key={item.id}
              className={`flex items-start gap-4 border-b border-[#eeeeF2] px-5 py-4 last:border-0 sm:px-6 ${
                item.configured ? "" : "bg-[#fffdf7]"
              }`}
            >
              <span
                className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ${
                  item.configured
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {item.configured ? <HugeiconsIcon icon={Tick02Icon} size={15} /> : <HugeiconsIcon icon={Alert02Icon} size={15} />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <code className="text-sm font-semibold text-[#3f3f49]">{item.label}</code>
                  {!item.required && (
                    <span className="rounded-full bg-[#f4f4f7] px-2 py-0.5 text-[11px] font-medium text-[#85859d]">
                      Optional
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm leading-6 text-[#85859d]">{item.description}</p>
              </div>
              <span className={`shrink-0 text-xs font-semibold ${item.configured ? "text-emerald-700" : "text-amber-700"}`}>
                {item.configured ? "Configured" : "Missing"}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
