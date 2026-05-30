export type Categorie = "Carrosserie" | "Moteur" | "Éclairage" | "Suspension";

export type Product = {
  id: string;
  nom: string;
  reference: string;
  categorie: Categorie;
  marque: string;
  prixHT: number;
  tva: 20;
  image: string;
  description: string;
  stock: number;
};

export type CartItem = Product & {
  quantite: number;
  totalHT: number;
  montantTVA: number;
  totalTTC: number;
};

export type CheckoutClient = {
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
};

export type CheckoutVehicule = {
  marque: string;
  modele: string;
  annee: string;
  numeroMoteur: string;
  numeroTransmission: string;
  couleur: string;
  carburant: string;
};

export type Order = {
  id: string;
  trackingId?: string;
  date: string;
  dateLimite: string;
  statut: "En attente" | "Payé" | "Annulée";
  client: CheckoutClient;
  vehicule: CheckoutVehicule;
  items: CartItem[];
  totalHT: number;
  totalTVA: number;
  totalTTC: number;
  paiement: "Carte Bancaire" | "Virement" | "Espèces";
  vendeur: "Jossen";
};
