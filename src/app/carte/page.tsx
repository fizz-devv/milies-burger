import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Instagram, Phone } from "lucide-react";
import {
  ALA_CARTE,
  FORMULAS,
  PROTEIN_CHOICES,
  RECIPES,
  TRUCK,
} from "@/lib/truck-data";

export const metadata: Metadata = {
  title: "La Carte, Formules & Burger de la Quinzaine",
  description:
    "Carte complète de Milie's Burger à Nantes : Formules Classique (14 €) et Complète (15 €), Le Basic, Le Spicy, Burger de la Quinzaine, salade gourmande, frites et desserts maison.",
  alternates: {
    canonical: "/carte",
  },
};

export default function CartePage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* En-tête bleu nuit + Formules */}
      <section className="border-b-4 border-crimson bg-navy py-12 text-cream sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-bun-soft">
                Carte officielle · Fait maison
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl">
                Nos formules &amp; burgers
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/80">
                Tous nos burgers sont préparés à la minute sur pain boulanger de{" "}
                {TRUCK.bakeryPartner.name} ({TRUCK.bakeryPartner.city}).
              </p>
            </div>
            <a
              href={TRUCK.phone.href}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-crimson-dark"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Commander · {TRUCK.phone.display}</span>
            </a>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FORMULAS.map((formula) => (
              <article
                key={formula.name}
                className="flex flex-col justify-between rounded-2xl border border-cream/15 bg-navy-soft/80 p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-xl font-bold text-cream">
                      {formula.name}
                    </h2>
                    <span className="shrink-0 font-serif text-2xl font-bold tabular-nums text-bun-soft">
                      {formula.price}
                    </span>
                  </div>
                  {formula.badge && (
                    <span className="mt-2 inline-block rounded-full bg-crimson px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cream">
                      {formula.badge}
                    </span>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-cream/80">
                    {formula.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs text-cream/70">
            Option <strong>Double viande</strong> disponible sur La Classique et
            La Complète pour <strong>+2,00&nbsp;€</strong>.
          </p>
        </div>
      </section>

      {/* Bloc 2 — Les Recettes + Photo du Burger de la Quinzaine */}
      <section className="border-b border-border-warm bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">
                Variez les plaisirs
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-navy sm:text-4xl">
                Les recettes du camion
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {PROTEIN_CHOICES.map((choice) => (
                  <span
                    key={choice}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-parchment px-3 py-1 text-xs font-semibold text-navy"
                  >
                    <Check
                      className="h-3.5 w-3.5 text-crimson"
                      aria-hidden="true"
                    />
                    {choice}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                {RECIPES.map((recipe) => (
                  <article
                    key={recipe.name}
                    className="rounded-2xl border border-border-warm bg-parchment/55 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-xl font-bold text-navy">
                        {recipe.name}
                      </h3>
                      <span className="rounded-full bg-navy/10 px-2.5 py-0.5 text-[11px] font-bold text-navy">
                        {recipe.tag}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {recipe.description}
                    </p>
                    {recipe.note && (
                      <p className="mt-2 text-xs font-medium text-crimson">
                        {recipe.note}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <aside className="space-y-4 lg:col-span-5">
              <figure className="overflow-hidden rounded-2xl border border-border-warm bg-parchment/50">
                <div className="relative aspect-[4/5] w-full bg-navy">
                  <Image
                    src="/images/burger-quinzaine.jpg"
                    alt={`Exemple de Burger de la Quinzaine au camion ${TRUCK.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-slate">
                  <span>
                    Exemple d&apos;ardoise du Burger de la Quinzaine (recette
                    renouvelée tous les 15 jours)
                  </span>
                  <a
                    href={TRUCK.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-bold text-navy hover:text-crimson"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Voir</span>
                  </a>
                </figcaption>
              </figure>
            </aside>
          </div>
        </div>
      </section>

      {/* Bloc 3 — À la Carte & Accompagnements maison */}
      <section className="bg-parchment/70 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-border-warm bg-cream p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">
                Tarifs à l&apos;unité
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-navy">
                À la carte &amp; accompagnements
              </h2>

              <dl className="mt-6 divide-y divide-border-warm">
                {ALA_CARTE.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <div>
                      <dt className="text-sm font-bold text-navy">
                        {item.name}
                      </dt>
                      {item.detail && (
                        <dd className="mt-0.5 text-xs text-slate">
                          {item.detail}
                        </dd>
                      )}
                    </div>
                    <dd className="shrink-0 font-serif text-base font-bold tabular-nums text-crimson">
                      {item.price}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-xs text-muted">
                Les salades d&apos;accompagnement, soupes et desserts sont
                réalisés maison chaque semaine avec des recettes qui varient.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:grid-cols-1">
              <figure className="overflow-hidden rounded-2xl border border-border-warm bg-cream">
                <div className="relative aspect-[4/3] w-full bg-navy">
                  <Image
                    src="/images/formule-comptoir.jpg"
                    alt={`Formule burger, salade gourmande et desserts maison au comptoir ${TRUCK.name}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-xs font-medium text-slate">
                  Burgers, salades &amp; desserts préparés chaque semaine
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-border-warm bg-cream">
                <div className="relative aspect-[4/3] w-full bg-navy">
                  <Image
                    src="/images/desserts-soupe-maison.jpg"
                    alt={`Soupe maison, panna cotta, mousse au chocolat et cookie maison ${TRUCK.name}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-xs font-medium text-slate">
                  Soupes, cookies, panna cotta &amp; mousses maison
                </figcaption>
              </figure>

              <Link
                href="/tournee"
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-navy-soft lg:col-span-1"
              >
                <span>Voir où est le camion cette semaine</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
