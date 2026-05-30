"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCartIcon } from "@heroicons/react/24/solid";
import { useStorageState } from "@/lib/use-storage-state";
import { CART_KEY } from "@/lib/store";
import type { CartItem } from "@/lib/types";

const navLinks = [
  { href: "/", label: "Catalogue" },
  { href: "/#contact", label: "Contact" },
  { href: "/historique", label: "Historique" },
];

export function Navbar() {
  const pathname = usePathname();
  const [cart] = useStorageState<CartItem[]>(CART_KEY, []);
  const count = cart.reduce((sum, item) => sum + item.quantite, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#DC2626] text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="Allo Pièces 76" className="h-12 w-12 rounded-xl bg-white object-cover" />
          <div>
            <p className="text-sm font-semibold leading-4 text-white/80">Allo Pièces 76</p>
            <p className="text-xs font-medium text-white/70">Pièces Automobiles de Qualité</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition hover:text-black ${
                pathname === link.href ? "text-black" : "text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/panier"
          className="relative flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <ShoppingCartIcon className="h-5 w-5" />
          Panier
          <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-[#DC2626]">
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}
