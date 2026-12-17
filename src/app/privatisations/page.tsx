import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Check, Heart, Mail, Phone, Star } from "lucide-react";
import { EVENT_REVIEWS, TRUCK } from "@/lib/truck-data";

export const metadata: Metadata = {
  title: "Privatisation Food-Truck à Nantes — Mariages, Anniversaires & Entreprises",
  description:
    "Privatisez le food-truck Milie's Burger à Nantes et en Loire-Atlantique dès 30 personnes : mariages, retours de mariage, PACS, anniversaires, séminaires d'entreprise et festivals. Devis par e-mail ou téléphone.",
  alternates: {
    canonical: "/privatisations",
  },
};

export default function PrivatisationsPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — Hero Privatisation bleu nuit + photo camion */}
      <section className="border-b-4 border-crimson bg-navy py-12 text-cream sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-crimson px-3 py-1 text-xs font-bold uppercase tracking-wider text-cream">
                Dès 30 personnes · Nantes &amp; Loire-Atlantique
              </span>

              <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
                Milie&apos;s Burger s&apos;invite dans tous vos événements
              </h1>

              <p className="mt-4 text-base leading-relaxed text-cream/80">
                Mariage, retour de mariage, anniversaire, fête de PACS,
                séminaire d&apos;entreprise ou festival : Émilie déplace son
                food-truck avec des burgers artisanaux faits maison et une
                ambiance chaleureuse.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TRUCK.email.privatisationHref}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-crimson-dark"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Demander un devis</span>
                </a>
                <a
                  href={TRUCK.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-cream/25 bg-navy-soft px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:border-bun-soft"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{TRUCK.phone.display}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-cream/15 bg-navy-deep">
                <Image
                  src="/images/camion-nantes.jpg"
                  alt={`Food-truck ${TRUCK.name} disponible pour privatisation d'événements à Nantes`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Côté Perso & Côté Pro */}
      <section className="border-b border-border-warm bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-border-warm bg-parchment/60 p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-crimson text-cream">
                <Heart className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-navy">
                Côté Perso
              </h2>
              <p className="mt-2 text-sm text-slate">
                Mariages, retours de mariage, fêtes de PACS, anniversaires et
                réunions familiales.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    Burgers bœuf origine France, poulet halal pané maison ou
                    végétarien pour contenter tous les invités
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    Frites, sauces, salades et desserts préparés maison
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    Personnalisation possible du nom des burgers à l&apos;image
                    de votre événement
                  </span>
                </li>
              </ul>
            </article>

            <article className="rounded-3xl border border-border-warm bg-parchment/60 p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cream">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-navy">
                Côté Pro &amp; Collectif
              </h2>
              <p className="mt-2 text-sm text-slate">
                Déjeuners d&apos;entreprise, séminaires, inaugurations,
                festivals, fêtes d&apos;école et associations.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    Service fluide et rapide adapté aux groupes (dès 30
                    personnes)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    Facturation professionnelle et règlement par virement
                    bancaire accepté
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    Déplacement sur Nantes métropole et alentours (zone exacte
                    confirmée sur devis)
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Bloc 3 — Vrais retours clients Google (événements vérifiés) */}
      <section className="bg-parchment/70 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">
                Avis Google vérifiés · {TRUCK.rating.display}/5 (
                {TRUCK.rating.count} avis)
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-navy">
                Ils ont privatisé le camion
              </h2>
            </div>
            <a
              href={TRUCK.email.privatisationHref}
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-navy-soft"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{TRUCK.email.display}</span>
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EVENT_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="flex flex-col justify-between rounded-2xl border border-border-warm bg-cream p-6"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-bun">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-bun text-bun"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    « {review.quote} »
                  </p>
                </div>
                <p className="mt-4 border-t border-border-warm pt-3 text-xs font-bold text-navy">
                  {review.author} ·{" "}
                  <span className="font-medium text-muted">
                    {review.occasion} ({review.date})
                  </span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
