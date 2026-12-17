import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChefHat,
  MapPin,
  Phone,
  Star,
  Wheat,
} from "lucide-react";
import { TruckTracker } from "@/components/TruckTracker";
import {
  TRUCK,
  buildFoodEstablishmentJsonLd,
} from "@/lib/truck-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = buildFoodEstablishmentJsonLd();

  return (
    <main id="contenu-principal" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Bloc 1 — Hero lumineux food-truck artisanal (crème + bleu nuit + vrai camion & vrai burger) */}
      <section className="border-b border-border-warm bg-cream py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border-warm bg-parchment px-3.5 py-1.5 text-xs font-semibold text-navy">
                <span className="flex items-center gap-0.5 text-bun">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-bun text-bun"
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <span>
                  {TRUCK.rating.display}/5 ({TRUCK.rating.count}{" "}
                  {TRUCK.rating.source})
                </span>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.35rem]">
                {TRUCK.tagline}
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate">
                Food-truck de burgers 100&nbsp;% faits maison à Nantes : pains
                boulangers de{" "}
                <strong className="font-semibold text-ink">
                  {TRUCK.bakeryPartner.name}
                </strong>
                , bœuf frais origine France, poulet halal pané maison ou version
                végé.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/carte"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-navy px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-navy-soft"
                >
                  <span>Voir la carte &amp; formules</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={TRUCK.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-crimson-dark"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Commander · {TRUCK.phone.display}</span>
                </a>
              </div>

              <p className="mt-5 text-xs font-medium text-muted">
                Formules dès 14&nbsp;€ · Burger de la Quinzaine · Privatisations
                dès 30&nbsp;personnes
              </p>
            </div>

            {/* Double cadre photo authentique : camion bleu + burger artisanal */}
            <div className="grid grid-cols-12 gap-3.5 lg:col-span-6">
              <div className="relative col-span-12 aspect-[16/11] overflow-hidden rounded-2xl border-2 border-navy/15 bg-navy shadow-sm sm:col-span-7 sm:aspect-[4/5]">
                <Image
                  src="/images/camion-nantes.jpg"
                  alt={`Le food-truck bleu ${TRUCK.name} installé en tournée à Nantes`}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 32vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="col-span-12 grid grid-cols-2 gap-3.5 sm:col-span-5 sm:grid-cols-1">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-navy/15 bg-navy shadow-sm sm:aspect-auto sm:h-full">
                  <Image
                    src="/images/burger-quinzaine.jpg"
                    alt={`Burger de la Quinzaine artisanal sur pain boulanger aux graines — ${TRUCK.name}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 50vw, 22vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-navy/15 bg-navy shadow-sm sm:hidden">
                  <Image
                    src="/images/formule-comptoir.jpg"
                    alt={`Burger, salade gourmande et desserts maison au comptoir ${TRUCK.name}`}
                    fill
                    sizes="50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Tournée hebdomadaire en direct (priorité mobile) */}
      <section className="border-b border-border-warm bg-parchment/75 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-crimson">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Planning de la semaine</span>
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-navy sm:text-4xl">
                Où trouver le camion ?
              </h2>
            </div>
            <Link
              href="/tournee"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy underline decoration-crimson decoration-2 underline-offset-4 hover:text-crimson"
            >
              <span>Infos pratiques &amp; paiements</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7">
            <TruckTracker compact />
          </div>
        </div>
      </section>

      {/* Bloc 3 — Savoir-faire & Boulangerie partenaire locale */}
      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-border-warm bg-parchment/60 lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full bg-navy lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[340px]">
              <Image
                src="/images/boulangerie-confiture-de-lait.jpg"
                alt={`Véronica et Cyrille de la boulangerie Confiture de Lait à Nantes avec les pains burgers de ${TRUCK.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">
                {TRUCK.experienceYears} ans de restauration · Fait maison
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-navy">
                Des produits frais, un pain boulanger nantais
              </h2>

              <ul className="mt-5 space-y-3 text-sm text-slate">
                <li className="flex items-start gap-3">
                  <Wheat
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      {TRUCK.bakeryPartner.name} ({TRUCK.bakeryPartner.city})
                    </strong>{" "}
                    : pains burgers préparés par {TRUCK.bakeryPartner.owners}{" "}
                    avec la farine du {TRUCK.bakeryPartner.mill}.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ChefHat
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Tout est préparé maison par Émilie
                    </strong>{" "}
                    : viande de bœuf fraîche origine France, poulet halal pané
                    maison, sauces, frites, soupes et desserts de la semaine.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Award
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Privatisations Côté Pro &amp; Côté Perso
                    </strong>{" "}
                    : mariages, retours de mariage, PACS, anniversaires et
                    événements d&apos;entreprise dès 30 personnes.
                  </span>
                </li>
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/privatisations"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-navy-soft"
                >
                  <span>Privatiser le camion</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/carte"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-navy/25 bg-cream px-5 py-3 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:border-navy"
                >
                  <span>Découvrir les recettes</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
