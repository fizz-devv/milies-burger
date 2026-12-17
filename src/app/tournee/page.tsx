import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CreditCard, Phone } from "lucide-react";
import { TruckTracker } from "@/components/TruckTracker";
import { TRUCK } from "@/lib/truck-data";

export const metadata: Metadata = {
  title: "Tournée hebdomadaire & Emplacements autour de Nantes",
  description:
    "Où trouver le food-truck Milie's Burger cette semaine : mardi midi à Nantes (Cuba Coworking), mercredi soir à La Chapelle-Basse-Mer, jeudi midi à Saint-Herblain (SPIE) et jeudi soir à Petit-Mars.",
  alternates: {
    canonical: "/tournee",
  },
};

export default function TourneePage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — Planning & Itinéraires Google Maps */}
      <section className="border-b-4 border-crimson bg-navy py-10 text-cream sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bun-soft">
            Nantes · Divatte-sur-Loire · Saint-Herblain · Petit-Mars
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Tournée de la semaine
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/80">
            Retrouvez le camion bleu sur ses 4 emplacements hebdomadaires.
            Commande par téléphone conseillée au{" "}
            <a
              href={TRUCK.phone.href}
              className="font-bold text-bun-soft underline underline-offset-4"
            >
              {TRUCK.phone.display}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-border-warm bg-parchment/70 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <TruckTracker />
        </div>
      </section>

      {/* Bloc 2 — Infos pratiques & Moyens de paiement au camion */}
      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-border-warm bg-parchment/55 p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <CreditCard
                  className="h-5 w-5 text-crimson"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-2xl font-bold text-navy">
                  Moyens de paiement &amp; infos pratiques
                </h2>
              </div>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-slate sm:grid-cols-2">
                {TRUCK.paymentMethods.map((method) => (
                  <li key={method} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                      aria-hidden="true"
                    />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border-warm pt-5">
                {TRUCK.serviceTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border-warm bg-cream px-3 py-1 text-xs font-semibold text-navy"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-navy p-6 text-cream sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-bun-soft">
                  Événements privés &amp; pros
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-cream">
                  Besoin du camion le vendredi ou le week-end ?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cream/80">
                  Milie&apos;s Burger se déplace sur privatisation dès 30
                  personnes : mariages, retours de mariage, anniversaires et
                  entreprises autour de Nantes.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/privatisations"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cream px-5 py-3 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:bg-bun-soft"
                >
                  <span>Découvrir les privatisations</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={TRUCK.phone.href}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cream/25 bg-navy-soft px-5 py-3 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:border-bun-soft"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Appeler · {TRUCK.phone.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
