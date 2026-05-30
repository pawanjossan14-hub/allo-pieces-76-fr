"use client";

import Link from "next/link";
import { useStorageState } from "@/lib/use-storage-state";
import { ORDERS_KEY, formatCurrency, formatShortDate } from "@/lib/store";
import type { Order } from "@/lib/types";
import { downloadOrderPdf } from "@/lib/invoice";

export default function HistoryPage() {
  const [orders] = useStorageState<Order[]>(ORDERS_KEY, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-black">Historique des commandes</h1>

      {orders.length ? (
        <div className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-100 text-xs uppercase tracking-[0.2em] text-gray-500">
              <tr>
                <th className="px-4 py-3">N° Facture</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Articles</th>
                <th className="px-4 py-3">Total TTC</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-gray-200">
                  <td className="px-4 py-4 font-semibold text-black">{order.id}</td>
                  <td className="px-4 py-4">{formatShortDate(order.date)}</td>
                  <td className="px-4 py-4">{order.client.nom}</td>
                  <td className="px-4 py-4">{order.items.length}</td>
                  <td className="px-4 py-4 font-semibold text-black">{formatCurrency(order.totalTTC)}</td>
                  <td className="px-4 py-4">{order.statut}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/facture/${order.id}`} className="rounded-full border border-gray-300 px-3 py-1 text-xs font-semibold">
                        Voir Facture
                      </Link>
                      <button
                        type="button"
                        onClick={() => downloadOrderPdf(order)}
                        className="rounded-full bg-[#DC2626] px-3 py-1 text-xs font-semibold text-white"
                      >
                        Télécharger PDF
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
          <p className="text-xl font-bold text-black">Aucune commande enregistrée.</p>
          <p className="mt-2 text-gray-600">Les factures apparaîtront automatiquement après validation d’une commande.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-[#DC2626] px-5 py-3 font-bold text-white">
            Retour au catalogue
          </Link>
        </div>
      )}
    </div>
  );
}
