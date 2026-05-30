"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeftIcon, PrinterIcon } from "@heroicons/react/24/outline";
import { useStorageState } from "@/lib/use-storage-state";
import { ORDERS_KEY } from "@/lib/store";
import type { Order } from "@/lib/types";
import { InvoiceTemplate } from "@/components/InvoiceTemplate";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { downloadOrderPdf } from "@/lib/invoice";

export default function InvoicePage() {
  const params = useParams<{ id: string }>();
  const [orders] = useStorageState<Order[]>(ORDERS_KEY, []);
  const current = useMemo(() => orders.find((entry) => entry.id === params.id) ?? null, [orders, params.id]);

  if (!current) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-2xl font-bold text-black">Facture introuvable.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-[#DC2626] px-5 py-3 font-bold text-white">
          Retour
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/historique" className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 font-bold text-black">
          <ArrowLeftIcon className="h-5 w-5" />
          Retour
        </Link>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 font-bold text-white"
          >
            <PrinterIcon className="h-5 w-5" />
            Imprimer / Télécharger PDF
          </button>
          <button
            type="button"
            onClick={() => downloadOrderPdf(current)}
            className="rounded-full bg-[#DC2626] px-5 py-3 font-bold text-white"
          >
            Télécharger PDF
          </button>
          <WhatsAppButton order={current} />
        </div>
      </div>

      <InvoiceTemplate order={current} />
    </div>
  );
}
