"use client";

import type { CartItem as CartItemType } from "@/lib/types";
import { formatCurrency } from "@/lib/store";

type Props = {
  item: CartItemType;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

export function CartItem({ item, onIncrease, onDecrease, onRemove }: Props) {
  return (
    <tr className="border-b border-gray-200">
      <td className="py-4 pr-3">
        <img src={item.image} alt={item.nom} className="h-16 w-20 rounded-xl object-cover" />
      </td>
      <td className="py-4 pr-3 font-semibold text-black">{item.nom}</td>
      <td className="py-4 pr-3 text-gray-600">{item.reference}</td>
      <td className="py-4 pr-3">
        <div className="inline-flex items-center rounded-full border border-gray-300">
          <button type="button" onClick={() => onDecrease(item.id)} className="px-3 py-1 text-lg font-bold">
            -
          </button>
          <span className="px-3 text-sm font-semibold">{item.quantite}</span>
          <button type="button" onClick={() => onIncrease(item.id)} className="px-3 py-1 text-lg font-bold">
            +
          </button>
        </div>
      </td>
      <td className="py-4 pr-3 font-medium text-black">{formatCurrency(item.prixHT)}</td>
      <td className="py-4 pr-3">{formatCurrency(item.totalHT)}</td>
      <td className="py-4 pr-3">{formatCurrency(item.montantTVA)}</td>
      <td className="py-4 pr-3">{formatCurrency(item.totalTTC)}</td>
      <td className="py-4 pr-3">
        <button type="button" onClick={() => onRemove(item.id)} className="font-semibold text-red-600">
          Supprimer
        </button>
      </td>
    </tr>
  );
}
