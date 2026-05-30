"use client";

import type { Order } from "@/lib/types";
import { formatCurrency, formatShortDate } from "@/lib/store";

type Props = {
  orders: Order[];
  onView: (id: string) => void;
  onMarkPaid: (id: string) => void;
  onDelete: (id: string) => void;
};

export function AdminTable({ orders, onView, onMarkPaid, onDelete }: Props) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-sm">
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
                  <button onClick={() => onView(order.id)} className="rounded-full border border-gray-300 px-3 py-1 text-xs font-semibold">
                    Voir
                  </button>
                  <button
                    onClick={() => onMarkPaid(order.id)}
                    className="rounded-full bg-[#DC2626] px-3 py-1 text-xs font-semibold text-white"
                  >
                    Marquer Payé
                  </button>
                  <button onClick={() => onDelete(order.id)} className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600">
                    Supprimer
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
