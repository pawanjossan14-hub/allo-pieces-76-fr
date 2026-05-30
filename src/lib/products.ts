import type { Product } from "./types";

const svgData = (label: string, accent: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#111111"/>
          <stop offset="100%" stop-color="${accent}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#g)"/>
      <circle cx="540" cy="90" r="70" fill="rgba(255,255,255,0.08)"/>
      <circle cx="100" cy="390" r="90" fill="rgba(255,255,255,0.08)"/>
      <text x="40" y="250" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#ffffff">${label}</text>
      <text x="40" y="300" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#ffffff">Allo Pièces 76</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const products: Product[] = [
  {
    id: "p1",
    nom: "PARE CHOC AVANT - HYUNDAI i20",
    reference: "86511Q0000",
    categorie: "Carrosserie",
    marque: "Hyundai",
    prixHT: 125.0,
    tva: 20,
    image: svgData("Pare choc avant", "#DC2626"),
    description: "Pare choc avant compatible Hyundai i20, prêt pour montage.",
    stock: 7,
  },
  {
    id: "p2",
    nom: "AILE AVANT GAUCHE - HYUNDAI i20",
    reference: "66311Q0050",
    categorie: "Carrosserie",
    marque: "Hyundai",
    prixHT: 162.5,
    tva: 20,
    image: svgData("Aile avant gauche", "#991B1B"),
    description: "Aile avant gauche pour Hyundai i20, finition soignée.",
    stock: 4,
  },
  {
    id: "p3",
    nom: "PHARE AVANT GAUCHE - HYUNDAI BAYON",
    reference: "92101Q0050",
    categorie: "Éclairage",
    marque: "Hyundai",
    prixHT: 283.33,
    tva: 20,
    image: svgData("Phare avant gauche", "#B91C1C"),
    description: "Bloc optique gauche pour Hyundai Bayon.",
    stock: 3,
  },
  {
    id: "p4",
    nom: "SUPPORT AVANT GAUCHE - HYUNDAI",
    reference: "86551-Q0000",
    categorie: "Carrosserie",
    marque: "Hyundai",
    prixHT: 20.83,
    tva: 20,
    image: svgData("Support avant gauche", "#7F1D1D"),
    description: "Support avant gauche Hyundai, pièce de fixation.",
    stock: 12,
  },
  {
    id: "p5",
    nom: "RÉTROVISEUR GAUCHE - PEUGEOT 308",
    reference: "PG308-RG",
    categorie: "Carrosserie",
    marque: "Peugeot",
    prixHT: 89.99,
    tva: 20,
    image: svgData("Rétroviseur gauche", "#EF4444"),
    description: "Rétroviseur gauche pour Peugeot 308.",
    stock: 5,
  },
  {
    id: "p6",
    nom: "CAPOT AVANT - RENAULT CLIO",
    reference: "RN-CLO-CAP",
    categorie: "Carrosserie",
    marque: "Renault",
    prixHT: 210.0,
    tva: 20,
    image: svgData("Capot avant", "#111827"),
    description: "Capot avant Renault Clio, excellent état.",
    stock: 2,
  },
  {
    id: "p7",
    nom: "PARE CHOC ARRIÈRE - PEUGEOT 208",
    reference: "PG208-PCA",
    categorie: "Carrosserie",
    marque: "Peugeot",
    prixHT: 145.0,
    tva: 20,
    image: svgData("Pare choc arrière", "#DC2626"),
    description: "Pare choc arrière pour Peugeot 208.",
    stock: 6,
  },
  {
    id: "p8",
    nom: "VITRE AVANT GAUCHE - FORD FOCUS",
    reference: "FF-VAG-001",
    categorie: "Carrosserie",
    marque: "Ford",
    prixHT: 75.0,
    tva: 20,
    image: svgData("Vitre avant gauche", "#B91C1C"),
    description: "Vitre avant gauche Ford Focus.",
    stock: 8,
  },
  {
    id: "p9",
    nom: "AMORTISSEUR AVANT - TOYOTA YARIS",
    reference: "TY-AA-002",
    categorie: "Suspension",
    marque: "Toyota",
    prixHT: 95.0,
    tva: 20,
    image: svgData("Amortisseur avant", "#7C2D12"),
    description: "Amortisseur avant Toyota Yaris.",
    stock: 10,
  },
  {
    id: "p10",
    nom: "RADIATEUR - VOLKSWAGEN GOLF",
    reference: "VW-RAD-003",
    categorie: "Moteur",
    marque: "Volkswagen",
    prixHT: 320.0,
    tva: 20,
    image: svgData("Radiateur", "#1F2937"),
    description: "Radiateur Volkswagen Golf, refroidissement performant.",
    stock: 3,
  },
  {
    id: "p11",
    nom: "FILTRE À HUILE - RENAULT MEGANE",
    reference: "RN-FH-010",
    categorie: "Moteur",
    marque: "Renault",
    prixHT: 12.5,
    tva: 20,
    image: svgData("Filtre à huile", "#111111"),
    description: "Filtre à huile Renault Megane.",
    stock: 24,
  },
  {
    id: "p12",
    nom: "DISQUE DE FREIN - CITROEN C3",
    reference: "CT-DF-007",
    categorie: "Suspension",
    marque: "Citroën",
    prixHT: 55.0,
    tva: 20,
    image: svgData("Disque de frein", "#991B1B"),
    description: "Disque de frein Citroën C3.",
    stock: 9,
  },
];

export const categories = ["Toutes", ...new Set(products.map((product) => product.categorie))] as const;
export const marques = ["Toutes", ...new Set(products.map((product) => product.marque))] as const;

export const getProductById = (id: string) => products.find((product) => product.id === id);
