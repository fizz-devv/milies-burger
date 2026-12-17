import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { NAV_ITEMS, TRUCK } from "@/lib/truck-data";

export function Footer() {
  return (
    <footer className="border-t-4 border-crimson bg-navy pb-24 pt-12 text-cream/85 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-cream/25 bg-navy-deep">
                <Image
                  src="/images/logo-milies-burger.jpg"
                  alt={`Logo ${TRUCK.name}`}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-serif text-xl font-bold text-cream">
                  {TRUCK.name}
                </p>
                <p className="text-xs font-medium text-bun-soft">
                  Food-truck artisanal · Nantes &amp; alentours
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              « {TRUCK.tagline} » Burgers faits maison, pains de la boulangerie
              Confiture de Lait à Nantes et privatisations dès 30 personnes.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-bun-soft">
              Commandes &amp; Devis
            </p>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-cream/85">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bun" aria-hidden="true" />
                <a
                  href={TRUCK.phone.href}
                  className="whitespace-nowrap font-semibold text-cream hover:text-bun-soft"
                >
                  {TRUCK.phone.display}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-bun" aria-hidden="true" />
                <a
                  href={TRUCK.email.href}
                  className="break-all hover:text-bun-soft"
                >
                  {TRUCK.email.display}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-bun"
                  aria-hidden="true"
                />
                <span>Siège : {TRUCK.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Instagram
                  className="h-4 w-4 shrink-0 text-bun"
                  aria-hidden="true"
                />
                <a
                  href={TRUCK.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bun-soft"
                >
                  {TRUCK.links.instagramHandle}
                </a>
                <span className="text-cream/40" aria-hidden="true">
                  ·
                </span>
                <a
                  href={TRUCK.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bun-soft"
                >
                  Facebook
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-bun-soft">
              Navigation
            </p>
            <ul className="mt-4 space-y-2 text-sm text-cream/75">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/mentions-legales" className="hover:text-cream">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {TRUCK.name} ({TRUCK.legalEntity}) ·{" "}
            {TRUCK.address.city}
          </p>
          <p>
            Maquette de refonte sur-mesure — données &amp; photos vérifiées, à
            valider avec {TRUCK.manager}.
          </p>
        </div>
      </div>
    </footer>
  );
}
