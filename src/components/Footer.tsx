export function Footer() {
  return (
    <footer className="mt-16 bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img src="/logo.jpeg" alt="Allo Pièces 76" className="h-12 w-12 rounded-xl bg-white object-cover" />
            <div>
              <p className="font-bold text-white">Allo Pièces 76</p>
              <p className="text-sm text-white/70">Pièces Automobiles de Qualité</p>
            </div>
          </div>
        </div>

        <div className="space-y-2 text-sm text-white/85">
          <p className="font-bold text-white">Adresse</p>
          <p>8 Rue de Sotteville, 76100 Rouen, France</p>
          <p>Horaires: Lundi–Samedi : 10h–18h</p>
        </div>

        <div className="space-y-2 text-sm text-white/85">
          <p className="font-bold text-white">Contact</p>
          <p>Tél: 06 86 72 13 72</p>
          <p>WhatsApp: 06 86 72 13 72</p>
        </div>

        <div className="space-y-2 text-sm text-white/85">
          <p className="font-bold text-white">Paiement</p>
          <p>CB / Espèces / Virement</p>
          <p>Toutes commandes passées ne peuvent être annulées ni remboursées</p>
        </div>
      </div>
    </footer>
  );
}
