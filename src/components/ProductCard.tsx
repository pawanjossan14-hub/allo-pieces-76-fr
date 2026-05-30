"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/store";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img src={product.image} alt={product.nom} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600">{product.categorie}</p>
          <h3 className="mt-1 text-lg font-bold text-black">{product.nom}</h3>
          <p className="text-sm text-gray-600">Réf. {product.reference}</p>
        </div>
        <p className="text-sm text-gray-700">{product.description}</p>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500">HT</p>
            <p className="text-xl font-bold text-black">{formatCurrency(product.prixHT)}</p>
            <p className="text-sm text-gray-600">TTC {formatCurrency(product.prixHT * 1.2)}</p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="rounded-full bg-[#DC2626] px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </motion.article>
  );
}
