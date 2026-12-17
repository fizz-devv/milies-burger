import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { TRUCK } from "@/lib/truck-data";

export function MobileDock() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-warm bg-cream/95 px-3 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={TRUCK.phone.href}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-crimson px-3 py-3 text-xs font-bold uppercase tracking-wide text-cream active:bg-crimson-dark"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <Link
          href="/tournee"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-navy px-3 py-3 text-xs font-bold uppercase tracking-wide text-cream active:bg-navy-deep"
        >
          <MapPin className="h-4 w-4 shrink-0 text-bun-soft" aria-hidden="true" />
          <span>Où est le camion</span>
        </Link>
      </div>
    </div>
  );
}
