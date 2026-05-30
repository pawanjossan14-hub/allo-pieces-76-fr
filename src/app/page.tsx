"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { TruckIcon, PhoneIcon, ClockIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { categories, marques, products } from "@/lib/products";
import type { Product } from "@/lib/types";
import type { CartItem } from "@/lib/types";
import { CART_KEY, addProductToCart } from "@/lib/store";
import { useStorageState } from "@/lib/use-storage-state";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const [cart, setCart] = useStorageState<CartItem[]>(CART_KEY, []);
  const [categorie, setCategorie] = useState<"Toutes" | string>("Toutes");
  const [marque, setMarque] = useState<"Toutes" | string>("Toutes");
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = categorie === "Toutes" || product.categorie === categorie;
      const matchBrand = marque === "Toutes" || product.marque === marque;
      return matchCategory && matchBrand;
    });
  }, [categorie, marque]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantite, 0);

  const handleAdd = (product: Product) => {
    const next = addProductToCart(cart, product, 1);
    setCart(next);
    setToast(`${product.nom} ajouté au panier`);
    window.setTimeout(() => setToast(""), 2400);
  };

  return (
    <div className="bg-gray-50">
      <section className="bg-[#DC2626] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              Envoi France 🇫🇷
            </span>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">Allo Pièces 76</h1>
            <p className="max-w-2xl text-lg text-white/90">
              Pièces Automobiles de Qualité - Envoi France 🇫🇷
            </p>
            <div className="grid gap-3 text-sm text-white/90 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <MapPinIcon className="h-5 w-5" /> 8 Rue de Sotteville, 76100 Rouen
              </div>
              <div className="flex items-center gap-2">
                <ClockIcon className="h-5 w-5" /> Lun-Sam : 10h-18h
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon className="h-5 w-5" /> 06 86 72 13 72
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#catalogue"
                className="rounded-full bg-white px-5 py-3 font-bold text-[#DC2626] transition hover:opacity-90"
              >
                Voir le Catalogue
              </Link>
              <Link
                href="/panier"
                className="rounded-full border border-white px-5 py-3 font-bold text-white transition hover:bg-white hover:text-[#DC2626]"
              >
                Panier ({cartCount})
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-white p-6 text-black shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-gray-200 pb-4">
              <TruckIcon className="h-8 w-8 text-[#DC2626]" />
              <div>
                <p className="font-bold">Catalogue en ligne</p>
                <p className="text-sm text-gray-600">Commande, facture et WhatsApp automatisés</p>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm text-gray-700">
              <p>• 12 pièces automobiles prêtes à commander</p>
              <p>• TVA automatiquement calculée à 20%</p>
              <p>• Facture PDF et envoi WhatsApp en un clic</p>
              <p>• Historique client et tableau admin inclus</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-gray-100 p-4">
                <p className="text-gray-500">Produits</p>
                <p className="text-2xl font-bold text-black">{products.length}</p>
              </div>
              <div className="rounded-2xl bg-gray-100 p-4">
                <p className="text-gray-500">TVA</p>
                <p className="text-2xl font-bold text-black">20%</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="catalogue" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-600">Catalogue</p>
            <h2 className="text-3xl font-bold text-black">Nos pièces automobiles</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-gray-700">Catégorie</span>
              <select
                value={categorie}
                onChange={(e) => setCategorie(e.target.value)}
                className="rounded-2xl border border-gray-300 bg-white px-4 py-3"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-gray-700">Marque</span>
              <select
                value={marque}
                onChange={(e) => setMarque(e.target.value)}
                className="rounded-2xl border border-gray-300 bg-white px-4 py-3"
              >
                {marques.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </div>
        </AnimatePresence>

        <section id="contact" className="mt-16 rounded-3xl bg-black px-8 py-10 text-white">
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Contact</p>
              <h3 className="mt-2 text-2xl font-bold">Allo Pièces 76</h3>
            </div>
            <div className="space-y-2 text-white/85">
              <p>8 Rue de Sotteville, 76100 Rouen, France</p>
              <p>Lundi-Samedi : 10h-18h</p>
            </div>
            <div className="space-y-2 text-white/85">
              <p>Tél: 06 86 72 13 72</p>
              <p>WhatsApp: 06 86 72 13 72</p>
            </div>
          </div>
        </section>
      </section>

      {toast ? (
        <div className="fixed bottom-6 right-6 rounded-full bg-black px-4 py-3 text-sm font-semibold text-white shadow-2xl">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
