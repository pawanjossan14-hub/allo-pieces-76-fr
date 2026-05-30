"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminTable } from "@/components/AdminTable";
import { useStorageState } from "@/lib/use-storage-state";
import {
  ORDERS_KEY,
  deleteOrder,
  formatCurrency,
  isAdminAuthenticated,
  setAdminAuthenticated,
  updateOrder,
} from "@/lib/store";
import type { Order } from "@/lib/types";

const PASSWORD = "allopieces2024";

export default function AdminPage() {
  const router = useRouter();
  const [orders, setOrders] = useStorageState<Order[]>(ORDERS_KEY, []);
  const [authenticated, setAuthenticated] = useState(isAdminAuthenticated());
  const [password, setPassword] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filtered = useMemo(() => {
    return orders.filter((order) => {
      const orderDate = new Date(order.date.split("/").reverse().join("-")).getTime();
      const from = fromDate ? new Date(fromDate).getTime() : -Infinity;
      const to = toDate ? new Date(toDate).getTime() : Infinity;
      return orderDate >= from && orderDate <= to;
    });
  }, [fromDate, orders, toDate]);

  const totals = useMemo(() => {
    return filtered.reduce(
      (acc, order) => {
        acc.totalHT += order.totalHT;
        acc.totalTTC += order.totalTTC;
        if (order.statut === "En attente") acc.pending += 1;
        return acc;
      },
      { totalHT: 0, totalTTC: 0, pending: 0 }
    );
  }, [filtered]);

  const handleLogin = () => {
    if (password === PASSWORD) {
      setAdminAuthenticated(true);
      setAuthenticated(true);
    }
  };

  const handleMarkPaid = (id: string) => {
    updateOrder(id, { statut: "Payé" });
    setOrders((current) => current.map((order) => (order.id === id ? { ...order, statut: "Payé" } : order)));
  };

  const handleDelete = (id: string) => {
    deleteOrder(id);
    setOrders((current) => current.filter((order) => order.id !== id));
  };

  const exportCsv = () => {
    const headers = ["id", "date", "client", "articles", "totalHT", "totalTVA", "totalTTC", "statut"];
    const rows = filtered.map((order) => [
      order.id,
      order.date,
      order.client.nom,
      order.items.length,
      order.totalHT.toFixed(2),
      order.totalTVA.toFixed(2),
      order.totalTTC.toFixed(2),
      order.statut,
    ]);
    const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "allo-pieces-76-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-black">Accès Admin</h1>
          <p className="mt-2 text-gray-600">Entrez le mot de passe pour accéder au tableau de bord.</p>
          <label className="mt-6 grid gap-2">
            <span className="text-sm font-semibold text-gray-700">Mot de passe</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-2xl border border-gray-300 px-4 py-3"
            />
          </label>
          <button onClick={handleLogin} className="mt-6 w-full rounded-full bg-[#DC2626] px-5 py-3 font-bold text-white">
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-black">Tableau de bord Admin</h1>
          <p className="mt-2 text-gray-600">Gestion des commandes, factures, paiements et export CSV.</p>
        </div>
        <button
          onClick={exportCsv}
          className="rounded-full bg-black px-5 py-3 font-bold text-white transition hover:opacity-90"
        >
          Exporter CSV
        </button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {[
          ["Total commandes", String(filtered.length)],
          ["Total CA HT", formatCurrency(totals.totalHT)],
          ["Total CA TTC", formatCurrency(totals.totalTTC)],
          ["Commandes en attente", String(totals.pending)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl bg-black p-5 text-white">
            <p className="text-sm text-white/70">{label}</p>
            <p className="mt-2 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-gray-700">Date de début</span>
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="rounded-2xl border border-gray-300 px-4 py-3" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-gray-700">Date de fin</span>
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="rounded-2xl border border-gray-300 px-4 py-3" />
        </label>
      </div>

      <div className="mt-8">
        <AdminTable
          orders={filtered}
          onView={(id) => router.push(`/facture/${id}`)}
          onMarkPaid={handleMarkPaid}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
