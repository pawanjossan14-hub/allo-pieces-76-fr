"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useStorageState } from "@/lib/use-storage-state";
import { CART_KEY, ORDERS_KEY, calculateCartTotals, formatCurrency, saveOrder, saveOrders, clearCart } from "@/lib/store";
import type { CartItem, CheckoutClient, CheckoutVehicule, Order } from "@/lib/types";
import { createOrder } from "@/lib/invoice";

type FormState = CheckoutClient & CheckoutVehicule & { paiement: Order["paiement"] };

const initialForm: FormState = {
  nom: "",
  email: "",
  telephone: "",
  adresse: "",
  marque: "",
  modele: "",
  annee: "",
  numeroMoteur: "",
  numeroTransmission: "",
  couleur: "",
  carburant: "",
  paiement: "Carte Bancaire",
};

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useStorageState<CartItem[]>(CART_KEY, []);
  const [orders, setOrders] = useStorageState<Order[]>(ORDERS_KEY, []);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const totals = useMemo(() => calculateCartTotals(cart), [cart]);

  const update = (field: keyof FormState, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async () => {
    setSubmitting(true);
    const order = createOrder(
      {
        nom: form.nom,
        email: form.email,
        telephone: form.telephone,
        adresse: form.adresse,
      },
      {
        marque: form.marque,
        modele: form.modele,
        annee: form.annee,
        numeroMoteur: form.numeroMoteur,
        numeroTransmission: form.numeroTransmission,
        couleur: form.couleur,
        carburant: form.carburant,
      },
      form.paiement,
      cart
    );

    const nextOrders = [order, ...orders];
    setOrders(nextOrders);
    saveOrder(order);
    setCart([]);
    clearCart();
    saveOrders(nextOrders);
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    router.push(`/confirmation?id=${order.id}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-black">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 grid gap-3 sm:grid-cols-5">
            {["Client", "Véhicule", "Paiement", "Récapitulatif", "Confirmation"].map((label, index) => (
              <div key={label} className={`rounded-2xl p-3 text-center text-sm font-semibold ${step === index + 1 ? "bg-[#DC2626] text-white" : "bg-gray-100 text-gray-600"}`}>
                {index + 1}. {label}
              </div>
            ))}
          </div>

          {step === 1 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["nom", "Nom complet"],
                ["email", "Email"],
                ["telephone", "Téléphone"],
                ["adresse", "Adresse (optionnelle)"],
              ].map(([field, label]) => (
                <label key={field} className="grid gap-2">
                  <span className="text-sm font-semibold text-gray-700">{label}</span>
                  <input
                    value={form[field as keyof FormState]}
                    onChange={(e) => update(field as keyof FormState, e.target.value)}
                    className="rounded-2xl border border-gray-300 px-4 py-3"
                  />
                </label>
              ))}
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["marque", "Marque"],
                ["modele", "Modèle"],
                ["annee", "Année"],
                ["numeroMoteur", "N° Moteur"],
                ["numeroTransmission", "N° Transmission"],
                ["couleur", "Couleur"],
                ["carburant", "Carburant"],
              ].map(([field, label]) => (
                <label key={field} className="grid gap-2">
                  <span className="text-sm font-semibold text-gray-700">{label}</span>
                  <input
                    value={form[field as keyof FormState]}
                    onChange={(e) => update(field as keyof FormState, e.target.value)}
                    className="rounded-2xl border border-gray-300 px-4 py-3"
                  />
                </label>
              ))}
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-3">
              {[
                ["Carte Bancaire", "Carte Bancaire"],
                ["Virement", "Virement"],
                ["Espèces", "Espèces sur place"],
              ].map(([value, label]) => (
                <label key={value} className="flex items-center gap-3 rounded-2xl border border-gray-200 px-4 py-3">
                  <input
                    type="radio"
                    name="paiement"
                    checked={form.paiement === value}
                    onChange={() => update("paiement", value)}
                  />
                  <span className="font-semibold text-black">{label}</span>
                </label>
              ))}
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-6">
              <div className="rounded-2xl bg-gray-50 p-4">
                <h2 className="text-lg font-bold text-black">Récapitulatif commande</h2>
                <div className="mt-4 space-y-2 text-sm text-gray-700">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between gap-4">
                      <span>
                        {item.nom} x{item.quantite}
                      </span>
                      <strong>{formatCurrency(item.totalTTC)}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-2 rounded-2xl border border-gray-200 p-4 text-sm">
                <p>
                  <strong>Client:</strong> {form.nom} - {form.email} - {form.telephone}
                </p>
                <p>
                  <strong>Véhicule:</strong> {form.marque} {form.modele} {form.annee}
                </p>
                <p>
                  <strong>Paiement:</strong> {form.paiement}
                </p>
              </div>
            </div>
          ) : null}

          {step === 5 ? (
            <div className="space-y-4 rounded-3xl bg-green-50 p-6">
              <p className="text-2xl font-bold text-green-700">Commande prête à être validée</p>
              <p className="text-gray-700">
                En validant, la facture sera créée automatiquement, enregistrée localement et vous serez redirigé vers la page de confirmation.
              </p>
              <button
                type="button"
                disabled={submitting}
                onClick={submit}
                className="rounded-full bg-[#DC2626] px-6 py-3 font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {submitting ? "Génération en cours..." : "Confirmer et générer la facture"}
              </button>
            </div>
          ) : null}

          <div className="mt-8 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(1, current - 1))}
              className="rounded-full border border-gray-300 px-5 py-3 font-bold text-black"
            >
              Précédent
            </button>
            {step < 5 ? (
              <button
                type="button"
                onClick={() => setStep((current) => Math.min(5, current + 1))}
                className="rounded-full bg-[#DC2626] px-5 py-3 font-bold text-white"
              >
                Suivant
              </button>
            ) : null}
          </div>
        </section>

        <aside className="h-fit rounded-3xl bg-black p-6 text-white">
          <h2 className="text-2xl font-bold">Résumé</h2>
          <div className="mt-6 space-y-3">
            <div className="flex justify-between">
              <span>Total HT</span>
              <strong>{formatCurrency(totals.totalHT)}</strong>
            </div>
            <div className="flex justify-between">
              <span>TVA</span>
              <strong>{formatCurrency(totals.totalTVA)}</strong>
            </div>
            <div className="flex justify-between border-t border-white/15 pt-3 text-lg">
              <span>Total TTC</span>
              <strong>{formatCurrency(totals.totalTTC)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
