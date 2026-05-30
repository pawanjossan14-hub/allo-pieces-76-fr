"use client";

import type { Order } from "@/lib/types";
import { sendWhatsApp } from "@/lib/invoice";

type Props = {
  order: Order;
  label?: string;
  className?: string;
};

export function WhatsAppButton({ order, label = "Envoyer via WhatsApp", className = "" }: Props) {
  return (
    <button
      type="button"
      onClick={() => sendWhatsApp(order)}
      className={`rounded-full bg-green-600 px-5 py-3 font-bold text-white transition hover:bg-green-700 ${className}`}
    >
      {label}
    </button>
  );
}
