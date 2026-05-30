import type { Order } from "@/lib/types";
import { company } from "@/lib/company";
import { formatCurrency } from "@/lib/store";

type Props = {
  order: Order;
  printMode?: boolean;
};

export function InvoiceTemplate({ order, printMode = false }: Props) {
  return (
    <div
      id="invoice-area"
      className={`mx-auto w-full max-w-[794px] bg-white p-4 text-sm text-black ${printMode ? "" : "rounded-3xl shadow-2xl"}`}
    >
      <div className="flex items-start gap-4 border-b border-gray-300 pb-4">
        <img src="/logo.jpeg" alt="Allo Pièces 76" className="h-20 w-20 rounded-2xl object-cover" />
        <div>
          <h1 className="text-2xl font-bold text-black">Allo Pièces 76</h1>
          <p className="text-gray-700">{company.address}</p>
          <p className="text-gray-700">Tél: {company.phone}</p>
          <p className="text-gray-700">{company.hours}</p>
        </div>
      </div>

      <div className="grid gap-3 border-b border-gray-300 py-4 sm:grid-cols-2">
        <div>
          <p className="font-bold text-black">FACTURE N°: {order.id}</p>
          <p>Date: {order.date}</p>
        </div>
        <div>
          <p className="font-bold text-black">Acheteur</p>
          <p>{order.client.nom}</p>
          <p>{order.client.email}</p>
          <p>{order.client.telephone}</p>
        </div>
      </div>

      <div className="grid gap-3 border-b border-gray-300 py-4 sm:grid-cols-2">
        <div>
          <p className="font-bold text-black">VÉHICULE</p>
          <p>Marque: {order.vehicule.marque}</p>
          <p>Modèle: {order.vehicule.modele}</p>
          <p>Année: {order.vehicule.annee}</p>
        </div>
        <div>
          <p>N° Moteur: {order.vehicule.numeroMoteur}</p>
          <p>N° Transmission: {order.vehicule.numeroTransmission}</p>
          <p>Couleur: {order.vehicule.couleur}</p>
          <p>Carburant: {order.vehicule.carburant}</p>
        </div>
      </div>

      <div className="overflow-x-auto border-b border-gray-300 py-4">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-gray-300 text-[10px] uppercase tracking-[0.2em] text-gray-500">
              <th className="py-2 pr-2">N°</th>
              <th className="py-2 pr-2">Désignation</th>
              <th className="py-2 pr-2">Réf</th>
              <th className="py-2 pr-2">Qté</th>
              <th className="py-2 pr-2">PU HT</th>
              <th className="py-2 pr-2">Total HT</th>
              <th className="py-2 pr-2">TVA</th>
              <th className="py-2 pr-2">Montant TVA</th>
              <th className="py-2 pr-2">Total TTC</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, index) => (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="py-2 pr-2">{index + 1}</td>
                <td className="py-2 pr-2">{item.nom}</td>
                <td className="py-2 pr-2">{item.reference}</td>
                <td className="py-2 pr-2">{item.quantite}</td>
                <td className="py-2 pr-2">{formatCurrency(item.prixHT)}</td>
                <td className="py-2 pr-2">{formatCurrency(item.totalHT)}</td>
                <td className="py-2 pr-2">20%</td>
                <td className="py-2 pr-2">{formatCurrency(item.montantTVA)}</td>
                <td className="py-2 pr-2">{formatCurrency(item.totalTTC)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 border-b border-gray-300 py-4 sm:grid-cols-3">
        <div>
          <p className="text-gray-500">Total HT</p>
          <p className="text-lg font-bold">{formatCurrency(order.totalHT)}</p>
        </div>
        <div>
          <p className="text-gray-500">TVA 20%</p>
          <p className="text-lg font-bold">{formatCurrency(order.totalTVA)}</p>
        </div>
        <div>
          <p className="text-gray-500">TOTAL TTC</p>
          <p className="text-lg font-bold">{formatCurrency(order.totalTTC)}</p>
        </div>
      </div>

      <div className="grid gap-3 border-b border-gray-300 py-4 sm:grid-cols-2">
        <div>
          <p>Mode de règlement: {order.paiement}</p>
          <p>À payer: {formatCurrency(order.totalTTC)}</p>
          <p>Montant payé: 0,00 €</p>
        </div>
        <div>
          <p>Date limite de règlement: {order.dateLimite}</p>
        </div>
      </div>

      <div className="border-b border-gray-300 py-4 text-center text-xs leading-5 sm:text-sm">
        <p>PAIEMENTS ACCEPTÉS: ESPÈCES / CB / VIREMENT</p>
        <p>TOUTES COMMANDES NE PEUVENT ÊTRE ANNULÉES NI REMBOURSÉES SOUS PEINE DE PERDRE L&apos;ACOMPTE</p>
        <p>RÉCUPÉREZ VOTRE COMMANDE SOUS 7 JOURS</p>
        <p>MÉCANIQUE: SOUS 10 JOURS AVANT RETOUR FOURNISSEUR</p>
        <p>NOUS VOUS REMERCIONS DE VOTRE CONFIANCE</p>
      </div>

      <div className="grid gap-4 pt-4 sm:grid-cols-2">
        <div>
          <p className="font-bold text-black">Nom du vendeur: {order.vendeur}</p>
        </div>
        <div>
          <p className="font-bold text-black">Signature client: _____________</p>
          <p className="italic text-gray-700">Bon pour accord</p>
        </div>
      </div>
    </div>
  );
}
