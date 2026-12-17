export interface TruckStop {
  id: string;
  /** 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi */
  dayIndex: number;
  dayName: string;
  schemaDay: string;
  serviceLabel: "Midi" | "Soir";
  open: string;
  close: string;
  timeDisplay: string;
  spotName: string;
  street: string;
  city: string;
  postalCode: string;
  mapsDirectionsUrl: string;
}

export interface FormulaItem {
  name: string;
  price: string;
  badge?: string;
  description: string;
}

export interface RecipeItem {
  name: string;
  tag: string;
  description: string;
  note?: string;
}

export interface AlaCarteItem {
  name: string;
  price: string;
  detail?: string;
}

export interface EventReview {
  author: string;
  occasion: string;
  quote: string;
  date: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://milies-burger.vercel.app";

export const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/tournee", label: "Tournée" },
  { href: "/carte", label: "La Carte" },
  { href: "/privatisations", label: "Privatisations" },
  { href: "/contact", label: "Contact" },
] as const;

export const TRUCK = {
  name: "Milie's Burger",
  tagline: "Le goût du vrai burger, la générosité en plus !",
  subtitle: "Food-truck burgers artisanaux & privatisations à Nantes",
  legalEntity: "EI DURET EMILIE",
  manager: "Émilie Duret",
  siren: "918 070 442",
  rcs: "Nantes A 918 070 442",
  foundingYear: "2022",
  experienceYears: 13,
  address: {
    street: "88 Route de Sainte-Luce",
    postalCode: "44300",
    city: "Nantes",
    district: "La Noë Lambert",
    department: "Loire-Atlantique (44)",
    country: "France",
    countryCode: "FR",
    full: "88 Route de Sainte-Luce, 44300 Nantes",
  },
  geo: {
    latitude: 47.2348,
    longitude: -1.5194,
  },
  phone: {
    display: "07 83 77 18 34",
    href: "tel:+33783771834",
    e164: "+33783771834",
  },
  email: {
    display: "miliesburger@gmail.com",
    href: "mailto:miliesburger@gmail.com",
    privatisationHref:
      "mailto:miliesburger@gmail.com?subject=Demande%20de%20devis%20privatisation%20%E2%80%94%20Milie%27s%20Burger",
  },
  rating: {
    value: 4.9,
    display: "4,9",
    count: 101,
    fiveStarCount: 96,
    source: "Avis Google",
  },
  links: {
    googleMapsHq:
      "https://www.google.com/maps/dir/?api=1&destination=88+Route+de+Sainte-Luce%2C+44300+Nantes%2C+France",
    instagram: "https://www.instagram.com/milies_burger/",
    instagramHandle: "@milies_burger",
    facebook: "https://www.facebook.com/p/Milies-burger-100083593788375/",
    facebookLabel: "Milie's burger",
  },
  bakeryPartner: {
    name: "Boulangerie Confiture de Lait",
    owners: "Véronica et Cyrille",
    city: "Nantes",
    mill: "Moulin Planchot (Saint-Paul-en-Pareds, Vendée)",
  },
  paymentMethods: [
    "Carte bancaire (Visa, MasterCard, Amex, Maestro)",
    "Paiement sans contact & Apple Pay",
    "Ticket Restaurant® & Carte Titre-Restaurant",
    "Espèces",
    "Virement bancaire (événements)",
  ],
  serviceTags: [
    "À emporter",
    "Accessible PMR",
    "Animaux acceptés",
    "Privatisations dès 30 pers.",
  ],
  areaServed: [
    "Nantes (44300)",
    "Saint-Herblain (44800)",
    "La Chapelle-Basse-Mer / Divatte-sur-Loire (44450)",
    "Petit-Mars (44390)",
    "Agglomération nantaise & Loire-Atlantique (44)",
  ],
} as const;

export const WEEKLY_STOPS: TruckStop[] = [
  {
    id: "mardi-midi-nantes",
    dayIndex: 2,
    dayName: "Mardi",
    schemaDay: "Tuesday",
    serviceLabel: "Midi",
    open: "11:45",
    close: "13:30",
    timeDisplay: "11h45 – 13h30",
    spotName: "Parking Cuba Coworking",
    street: "9 Rue du Petit Châtelier",
    city: "Nantes",
    postalCode: "44300",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=9+Rue+du+Petit+Ch%C3%A2telier%2C+44300+Nantes%2C+France",
  },
  {
    id: "mercredi-soir-divatte",
    dayIndex: 3,
    dayName: "Mercredi",
    schemaDay: "Wednesday",
    serviceLabel: "Soir",
    open: "18:45",
    close: "20:30",
    timeDisplay: "18h45 – 20h30",
    spotName: "Place de l'Église",
    street: "Place de l'Église",
    city: "La Chapelle-Basse-Mer · Divatte-sur-Loire",
    postalCode: "44450",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Place+de+l%27%C3%89glise%2C+La+Chapelle-Basse-Mer%2C+44450+Divatte-sur-Loire%2C+France",
  },
  {
    id: "jeudi-midi-saint-herblain",
    dayIndex: 4,
    dayName: "Jeudi",
    schemaDay: "Thursday",
    serviceLabel: "Midi",
    open: "11:45",
    close: "13:30",
    timeDisplay: "11h45 – 13h30",
    spotName: "Parking SPIE Facilities",
    street: "31 Rue Bobby Sands",
    city: "Saint-Herblain",
    postalCode: "44800",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=31+Rue+Bobby+Sands%2C+44800+Saint-Herblain%2C+France",
  },
  {
    id: "jeudi-soir-petit-mars",
    dayIndex: 4,
    dayName: "Jeudi",
    schemaDay: "Thursday",
    serviceLabel: "Soir",
    open: "18:45",
    close: "20:30",
    timeDisplay: "18h45 – 20h30",
    spotName: "Centre Bourg (sur le parvis)",
    street: "Rue de Nantes, Centre Bourg",
    city: "Petit-Mars",
    postalCode: "44390",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Rue+de+Nantes%2C+Centre+Bourg%2C+44390+Petit-Mars%2C+France",
  },
];

export const FORMULAS: FormulaItem[] = [
  {
    name: "La Classique",
    price: "14,00 €",
    description:
      "1 burger au choix + 2 accompagnements au choix (frites maison, salade ou soupe*, dessert ou boisson).",
  },
  {
    name: "La Complète",
    price: "15,00 €",
    badge: "La plus gourmande",
    description:
      "1 burger au choix + 3 accompagnements au choix (frites maison, salade ou soupe*, dessert maison et boisson).",
  },
  {
    name: "L'Estivale",
    price: "14,00 €",
    description: "1 salade gourmande + 1 dessert maison + 1 boisson.",
  },
  {
    name: "Menu Enfant",
    price: "9,00 €",
    badge: "Le soir uniquement",
    description:
      "Cheeseburger ou nuggets Halal (×6) + frites maison + boisson ou dessert.",
  },
];

export const RECIPES: RecipeItem[] = [
  {
    name: "Le Basic",
    tag: "Classique de la carte",
    description:
      "Bun boulanger, sauce maison au choix (mayonnaise, ketchup, verte, miel moutarde ou crème fraîche ciboulette), salade, cornichons aigre-doux, cheddar & tomates confites.",
  },
  {
    name: "Le Spicy",
    tag: "Relevé",
    description:
      "Bun boulanger, sauce maison au choix (miel moutarde, verte ou hot pili pili), salade, piments, cheddar & tomates confites.",
  },
  {
    name: "Le Burger de la Quinzaine",
    tag: "Recette éphémère",
    description:
      "Une création originale renouvelée tous les 15 jours avec des produits de saison. Recette en cours annoncée sur Instagram (@milies_burger), Facebook et à l'ardoise du camion.",
    note: "Déclinable en bœuf frais origine France, poulet halal pané maison ou version végétarienne.",
  },
  {
    name: "La Salade Gourmande",
    tag: "Fraîcheur",
    description:
      "Salade, tomates confites, cornichons aigre-doux, cheddar, croûtons, version végétarienne ou poulet halal pané maison et sa sauce balsamique.",
  },
];

export const PROTEIN_CHOICES = [
  "Steak de bœuf frais — Origine France",
  "Steak de poulet halal — Pané maison",
  "Version végétarienne",
] as const;

export const ALA_CARTE: AlaCarteItem[] = [
  {
    name: "Burger seul",
    price: "10,50 €",
    detail: "Le Basic, Le Spicy ou le Burger de la Quinzaine",
  },
  {
    name: "Supplément Double viande",
    price: "+2,00 €",
    detail: "Disponible sur les formules Classique et Complète",
  },
  {
    name: "Salade gourmande seule",
    price: "10,50 €",
    detail: "Poulet halal pané maison ou version végé",
  },
  {
    name: "Frites maison, salade* ou soupe*",
    price: "3,00 €",
    detail: "*Recettes maison renouvelées chaque semaine selon disponibilité",
  },
  {
    name: "Sticks mozzarella ou Nuggets",
    price: "3,20 € / 4,20 € / 5,40 €",
    detail: "Par 4, par 6 ou par 9 pièces",
  },
  {
    name: "Dessert maison du moment",
    price: "2,00 €",
    detail: "Cookies, panna cotta, mousse chocolat… selon la semaine",
  },
  {
    name: "Boisson fraîche",
    price: "2,00 €",
  },
];

export const EVENT_REVIEWS: EventReview[] = [
  {
    author: "Ryan B.",
    occasion: "Dîner de mariage",
    date: "Juin 2026",
    quote:
      "Les burgers, frites, salades et desserts étaient excellentissimes. Petit bonus avec le nom des burgers à notre effigie, service ultra rapide et super convivial.",
  },
  {
    author: "Laura L.",
    occasion: "Retour de mariage",
    date: "Août 2025",
    quote:
      "Sortir 75 burgers en 1h30 à deux, chapeau ! Tout le monde a adoré les burgers et les frites maison.",
  },
  {
    author: "Baptiste F.",
    occasion: "Fête de PACS",
    date: "Juin 2026",
    quote:
      "Mention spéciale à Émilie pour sa réactivité et son professionnalisme qui ont facilité toute l'organisation.",
  },
];

export function buildFoodEstablishmentJsonLd() {
  const openingHoursSpecification = WEEKLY_STOPS.map((stop) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${stop.schemaDay}`,
    opens: stop.open,
    closes: stop.close,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "@id": `${SITE_URL}/#foodtruck`,
    name: TRUCK.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-milies-burger.jpg`,
    image: [
      `${SITE_URL}/images/camion-nantes.jpg`,
      `${SITE_URL}/images/burger-quinzaine.jpg`,
      `${SITE_URL}/images/formule-comptoir.jpg`,
    ],
    telephone: TRUCK.phone.e164,
    email: TRUCK.email.display,
    priceRange: "€€",
    servesCuisine: ["Burgers artisanaux", "Street-food maison", "Traiteur food-truck"],
    description:
      "Milie's Burger, food-truck de burgers artisanaux faits maison à Nantes (pains boulangerie Confiture de Lait, bœuf origine France, poulet halal pané maison, végé). Tournée hebdomadaire Nantes, Saint-Herblain, Divatte-sur-Loire, Petit-Mars et privatisations dès 30 personnes.",
    hasMenu: `${SITE_URL}/carte`,
    address: {
      "@type": "PostalAddress",
      streetAddress: TRUCK.address.street,
      postalCode: TRUCK.address.postalCode,
      addressLocality: TRUCK.address.city,
      addressRegion: "Pays de la Loire",
      addressCountry: TRUCK.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: TRUCK.geo.latitude,
      longitude: TRUCK.geo.longitude,
    },
    openingHoursSpecification,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: TRUCK.rating.value,
      reviewCount: TRUCK.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    areaServed: TRUCK.areaServed.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    sameAs: [TRUCK.links.instagram, TRUCK.links.facebook],
  };
}
