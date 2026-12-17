import type { Metadata } from "next";
import { TRUCK } from "@/lib/truck-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${TRUCK.name} (${TRUCK.legalEntity}) à ${TRUCK.address.city}.`,
  alternates: {
    canonical: "/mentions-legales",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <main id="contenu-principal" className="flex-1 bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">
          Informations réglementaires
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-navy">
          Mentions légales
        </h1>

        <div className="mt-8 space-y-6 rounded-3xl border border-border-warm bg-parchment/50 p-6 text-sm leading-relaxed text-slate sm:p-8">
          <section>
            <h2 className="font-serif text-xl font-bold text-navy">
              Éditeur de l&apos;établissement
            </h2>
            <ul className="mt-3 space-y-1.5">
              <li>
                <strong className="text-ink">Nom commercial :</strong>{" "}
                {TRUCK.name}
              </li>
              <li>
                <strong className="text-ink">Entité légale :</strong>{" "}
                {TRUCK.legalEntity} (Entrepreneur Individuel)
              </li>
              <li>
                <strong className="text-ink">Responsable :</strong>{" "}
                {TRUCK.manager}
              </li>
              <li>
                <strong className="text-ink">SIREN / RCS :</strong>{" "}
                {TRUCK.siren} ({TRUCK.rcs})
              </li>
              <li>
                <strong className="text-ink">Adresse :</strong>{" "}
                {TRUCK.address.full}
              </li>
              <li>
                <strong className="text-ink">Téléphone :</strong>{" "}
                {TRUCK.phone.display}
              </li>
              <li>
                <strong className="text-ink">E-mail :</strong>{" "}
                {TRUCK.email.display}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-navy">
              Statut de prévisualisation
            </h2>
            <p className="mt-2">
              Ce site est une maquette de démonstration sur-mesure conçue à
              partir des informations publiques vérifiées (carte officielle,
              planning et photographies de {TRUCK.name}). L&apos;hébergement et
              les mentions définitives seront finalisés après validation par{" "}
              {TRUCK.manager}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
