import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { TRUCK, WEEKLY_STOPS } from "@/lib/truck-data";

export const metadata: Metadata = {
  title: "Contact, commandes & réseaux — Nantes (44)",
  description:
    "Contacter Milie's Burger à Nantes : téléphone 07 83 77 18 34, e-mail miliesburger@gmail.com, Instagram @milies_burger et Facebook. Commandes au camion et devis privatisations.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main id="contenu-principal" className="flex-1 bg-parchment/55">
      <section className="border-b-4 border-crimson bg-navy py-10 text-cream sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bun-soft">
            Commandes &amp; Devis événements
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Contacter {TRUCK.name}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Bloc 1 — Carte directe téléphone, e-mail et réseaux */}
          <section className="flex flex-col justify-between rounded-3xl bg-navy p-6 text-cream sm:p-8 lg:col-span-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-cream">
                Joindre Émilie directement
              </h2>
              <p className="mt-2 text-sm text-cream/75">
                Pour réserver vos burgers en tournée ou demander un devis de
                privatisation dès 30 personnes.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3">
                <a
                  href={TRUCK.phone.href}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-crimson px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-crimson-dark"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {TRUCK.phone.display}</span>
                </a>
                <a
                  href={TRUCK.email.privatisationHref}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-cream px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:bg-bun-soft"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{TRUCK.email.display}</span>
                </a>
                <a
                  href={TRUCK.links.googleMapsHq}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-cream/25 bg-navy-soft px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:border-bun-soft"
                >
                  <Navigation
                    className="h-4 w-4 shrink-0 text-bun-soft"
                    aria-hidden="true"
                  />
                  <span>Itinéraire Google Maps (Siège Nantes)</span>
                </a>
              </div>

              <div className="mt-7 border-t border-cream/15 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-bun-soft">
                  Suivre le Burger de la Quinzaine
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={TRUCK.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-cream/20 bg-navy-soft px-4 py-2.5 text-xs font-semibold text-cream hover:border-bun-soft"
                  >
                    <Instagram
                      className="h-4 w-4 text-bun-soft"
                      aria-hidden="true"
                    />
                    <span>Instagram {TRUCK.links.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={TRUCK.links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-cream/20 bg-navy-soft px-4 py-2.5 text-xs font-semibold text-cream hover:border-bun-soft"
                  >
                    <span>Facebook {TRUCK.links.facebookLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-cream/15 pt-5 text-xs text-cream/75">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-bun" aria-hidden="true" />
                {TRUCK.address.full}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-bun-soft">
                <Star className="h-3.5 w-3.5 fill-bun text-bun" aria-hidden="true" />
                {TRUCK.rating.display}/5 ({TRUCK.rating.count} avis)
              </span>
            </div>
          </section>

          {/* Bloc 2 — Rappel rapide des 4 arrêts hebdomadaires */}
          <section className="rounded-3xl border border-border-warm bg-cream p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-serif text-2xl font-bold text-navy">
              Rappel des 4 créneaux en tournée
            </h2>
            <p className="mt-1.5 text-sm text-slate">
              Retrouvez le lien d&apos;itinéraire Google Maps direct pour chaque
              étape de la semaine.
            </p>

            <ul className="mt-6 divide-y divide-border-warm">
              {WEEKLY_STOPS.map((stop) => (
                <li
                  key={stop.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-crimson">
                      {stop.dayName} {stop.serviceLabel} · {stop.timeDisplay}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-navy">
                      {stop.spotName}
                    </p>
                    <p className="text-xs text-slate">
                      {stop.street}, {stop.postalCode} {stop.city}
                    </p>
                  </div>
                  <a
                    href={stop.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-navy/20 bg-parchment px-3 py-2 text-xs font-bold text-navy hover:bg-navy hover:text-cream"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs text-muted">
              Lundi, vendredi, samedi et dimanche : fermé en tournée publique —{" "}
              <Link
                href="/privatisations"
                className="font-semibold text-navy underline decoration-crimson underline-offset-2"
              >
                disponible sur privatisation
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
