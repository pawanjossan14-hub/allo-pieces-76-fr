"use client";

import Link from "next/link";
import { useStorageState } from "@/lib/use-storage-state";
import { CART_KEY, calculateCartTotals, formatCurrency, removeCartItem, updateCartQuantity } from "@/lib/store";
import type { CartItem } from "@/lib/types";
import { CartItem as CartRow } from "@/components/CartItem";

export default function CartPage() {
  const [cart, setCart] = useStorageState<CartItem[]>(CART_KEY, []);
  const totals = calculateCartTotals(cart);

  const handleIncrease = (id: string) => setCart((current) => updateCartQuantity(current, id, 1));
  const handleDecrease = (id: string) => setCart((current) => updateCartQuantity(current, id, -1));
  const handleRemove = (id: string) => setCart((current) => removeCartItem(current, id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-black">Votre panier</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_0.5fr]">
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          {cart.length ? (
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-100 text-xs uppercase tracking-[0.2em] text-gray-500">
                <tr>
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Désignation</th>
                  <th className="px-4 py-3">Référence</th>
                  <th className="px-4 py-3">Qté</th>
                  <th className="px-4 py-3">PU HT</th>
                  <th className="px-4 py-3">Total HT</th>
                  <th className="px-4 py-3">TVA 20%</th>
                  <th className="px-4 py-3">Total TTC</th>
                  <th className="px-4 py-3">Supprimer</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <CartRow key={item.id} item={item} onIncrease={handleIncrease} onDecrease={handleDecrease} onRemove={handleRemove} />
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center">
              <p className="text-lg font-semibold text-black">Le panier est vide.</p>
              <p className="mt-2 text-gray-600">Ajoutez des pièces depuis le catalogue pour démarrer.</p>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-3xl bg-black p-6 text-white">
          <h2 className="text-2xl font-bold">Résumé</h2>
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <span>Total HT</span>
              <strong>{formatCurrency(totals.totalHT)}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>TVA</span>
              <strong>{formatCurrency(totals.totalTVA)}</strong>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-3 text-lg">
              <span>Total TTC</span>
              <strong>{formatCurrency(totals.totalTTC)}</strong>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <Link href="/" className="rounded-full border border-white px-5 py-3 text-center font-bold transition hover:bg-white hover:text-black">
              Continuer mes achats
            </Link>
            <Link href="/checkout" className="rounded-full bg-[#DC2626] px-5 py-3 text-center font-bold text-white transition hover:bg-red-700">
              Passer la commande
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
