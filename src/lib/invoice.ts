import { createElement } from "react";
import { createRoot } from "react-dom/client";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { v4 as uuidv4 } from "uuid";
import { InvoiceTemplate } from "@/components/InvoiceTemplate";
import type { CartItem, CheckoutClient, CheckoutVehicule, Order } from "./types";

export const dueDate = (base = new Date(), days = 5) => {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("fr-FR");
};

export const createOrder = (
  client: CheckoutClient,
  vehicule: CheckoutVehicule,
  paiement: Order["paiement"],
  items: CartItem[]
) => {
  const totals = items.reduce(
    (acc, item) => {
      acc.totalHT += item.totalHT;
      acc.totalTVA += item.montantTVA;
      acc.totalTTC += item.totalTTC;
      return acc;
    },
    { totalHT: 0, totalTVA: 0, totalTTC: 0 }
  );

  return {
    id: `FAC-${Date.now()}`,
    trackingId: uuidv4(),
    date: new Date().toLocaleDateString("fr-FR"),
    dateLimite: dueDate(new Date(), 5),
    statut: "En attente" as const,
    client,
    vehicule,
    items,
    totalHT: totals.totalHT,
    totalTVA: totals.totalTVA,
    totalTTC: totals.totalTTC,
    paiement,
    vendeur: "Jossen" as const,
  };
};

export const sendWhatsApp = (order: Order) => {
  const message = `
Bonjour,

Je vous envoie ma facture de commande.

📋 Facture N°: ${order.id}
📅 Date: ${order.date}
👤 Client: ${order.client.nom}
🚗 Véhicule: ${order.vehicule.marque} ${order.vehicule.modele}

🛒 Articles commandés:
${order.items
  .map((item) => `- ${item.nom} (Réf: ${item.reference}) x${item.quantite} = ${item.totalTTC.toFixed(2)}€ TTC`)
  .join("\n")}

💰 Total HT: ${order.totalHT.toFixed(2)}€
💰 TVA 20%: ${order.totalTVA.toFixed(2)}€
💰 TOTAL TTC: ${order.totalTTC.toFixed(2)}€

💳 Mode de règlement: ${order.paiement}

Merci de votre confiance!
Allo Pièces 76 — 8 Rue de Sotteville, 76100 Rouen
Tél: 06 86 72 13 72
  `.trim();

  const url = `https://wa.me/33686721372?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

export const downloadOrderPdf = async (order: Order) => {
  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-10000px";
  host.style.top = "0";
  host.style.width = "794px";
  host.style.background = "#ffffff";
  document.body.appendChild(host);

  const root = createRoot(host);
  root.render(createElement(InvoiceTemplate, { order, printMode: true }));

  await new Promise((resolve) => window.setTimeout(resolve, 250));

  const target = host.firstElementChild as HTMLElement;
  const canvas = await html2canvas(target, {
    backgroundColor: "#ffffff",
    scale: 2,
    useCORS: true,
  });

  const pdf = new jsPDF("p", "mm", "a4");
  const imgData = canvas.toDataURL("image/png");
  const pdfWidth = 210;
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  if (pdfHeight <= 297) {
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  } else {
    const pageHeightPx = (canvas.width * 297) / 210;
    let remaining = canvas.height;
    let pageIndex = 0;
    while (remaining > 0) {
      const sliceHeight = Math.min(pageHeightPx, remaining);
      const sliceCanvas = document.createElement("canvas");
      sliceCanvas.width = canvas.width;
      sliceCanvas.height = sliceHeight;
      const ctx = sliceCanvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(canvas, 0, pageIndex * pageHeightPx, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);
      }
      const sliceData = sliceCanvas.toDataURL("image/png");
      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(sliceData, "PNG", 0, 0, pdfWidth, (sliceHeight * pdfWidth) / canvas.width);
      remaining -= sliceHeight;
      pageIndex += 1;
    }
  }

  pdf.save(`facture-${order.id}.pdf`);
  root.unmount();
  document.body.removeChild(host);
};
