"use client";

import Link from "next/link";
import { useMemo } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { useStorageState } from "@/lib/use-storage-state";
import { ORDERS_KEY } from "@/lib/store";
import type { Order } from "@/lib/types";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function ConfirmationClient({ id }: { id: string }) {
  const [orders] = useStorageState<Order[]>(ORDERS_KEY, []);
  const order = useMemo(() => orders.find((entry) => entry.id === id) ?? orders[0], [id, orders]);

  if (!order) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <p className="text-2xl font-bold text-black">Aucune commande trouvée.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-[#DC2626] px-5 py-3 font-bold text-white">
          Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-green-200 bg-green-50 p-8 text-center shadow-sm">
        <CheckCircleIcon className="mx-auto h-20 w-20 text-green-600" />
        <h1 className="mt-4 text-3xl font-bold text-black">Commande confirmée</h1>
        <p className="mt-3 text-gray-700">Votre commande a bien été enregistrée.</p>
        <p className="mt-4 text-lg font-semibold text-black">N° de commande: {order.id}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={`/facture/${order.id}`} className="rounded-full bg-[#DC2626] px-5 py-3 font-bold text-white">
            Voir ma Facture
          </Link>
          <WhatsAppButton order={order} />
          <Link href="/" className="rounded-full border border-gray-300 px-5 py-3 font-bold text-black">
            Retour au catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
