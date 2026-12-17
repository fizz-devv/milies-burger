import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileDock } from "@/components/MobileDock";
import { SITE_URL, TRUCK } from "@/lib/truck-data";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0D214F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${TRUCK.name} — Food-Truck Burgers Artisanaux & Privatisations à Nantes (44)`,
    template: `%s | ${TRUCK.name}`,
  },
  description:
    "Milie's Burger à Nantes : food-truck de burgers artisanaux faits maison (pain boulangerie Confiture de Lait, bœuf origine France, poulet halal pané maison, végé). Tournée Nantes, Saint-Herblain, Divatte-sur-Loire, Petit-Mars & privatisations dès 30 personnes.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: TRUCK.name,
    title: `${TRUCK.name} — Burgers Artisanaux & Privatisations à Nantes`,
    description:
      "Le goût du vrai burger, la générosité en plus ! Note Google 4,9/5 (101 avis). Planning hebdomadaire, carte & privatisations dès 30 personnes.",
    images: [
      {
        url: "/images/camion-nantes.jpg",
        width: 1080,
        height: 810,
        alt: `Le food-truck ${TRUCK.name} à Nantes`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TRUCK.name} — Food-Truck Burgers Artisanaux à Nantes`,
    description:
      "Burgers faits maison, pains artisanaux de Nantes & privatisations dès 30 pers. (4,9/5 · 101 avis Google).",
    images: ["/images/camion-nantes.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-cream font-sans text-ink antialiased selection:bg-bun-soft selection:text-navy">
        <div
          role="note"
          className="bg-navy px-4 py-1.5 text-center text-[11px] leading-snug text-cream/85"
        >
          <span className="font-bold text-bun-soft">
            Maquette de refonte sur-mesure
          </span>{" "}
          — carte officielle, planning &amp; vraies photos de {TRUCK.name} (à
          valider avec {TRUCK.manager}).
        </div>
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <MobileDock />
      </body>
    </html>
  );
}
