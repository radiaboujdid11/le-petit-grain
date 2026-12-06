// Boissons de la section « Choisissez votre café » de la page d'accueil.
// Données locales de la vitrine animée (photo, couleur, texte) ; le prix et la disponibilité
// viennent du produit lié dans le menu (productSlug).
// Chaque boisson a sa vraie photo (même format 4:5) dans public/images/drinks/.

import type { Locale } from "@/lib/format";

// Un texte dans les deux langues du site
type Localized = Record<Locale, string>;

type Flavor = {
  id: string;
  productSlug: string; // produit correspondant dans le menu (ajout au panier)
  name: Localized;
  tagline: Localized; // phrase courte sous le nom
  image: string; // photo 4:5
  accent: string; // couleur du halo lumineux derrière la photo
};

export const flavors: Flavor[] = [
  {
    id: "classic",
    productSlug: "iced-latte",
    name: { fr: "Classique", en: "Classic" },
    tagline: { fr: "Espresso glacé, lait d'avoine", en: "Iced espresso, oat milk" },
    image: "/images/drinks/classique.webp",
    accent: "#B9824E",
  },
  {
    id: "caramel",
    productSlug: "iced-caramel-latte",
    name: { fr: "Caramel", en: "Caramel" },
    tagline: { fr: "Caramel au beurre salé, cuit maison", en: "House-made salted butter caramel" },
    image: "/images/drinks/caramel.webp",
    accent: "#C8892E",
  },
  {
    id: "vanilla",
    productSlug: "latte-vanille",
    name: { fr: "Vanille", en: "Vanilla" },
    tagline: { fr: "Latte vanille, chantilly maison", en: "Vanilla latte, house whipped cream" },
    image: "/images/drinks/vanille.webp",
    accent: "#D7B98D",
  },
  {
    id: "mocha",
    productSlug: "iced-moka",
    name: { fr: "Moka", en: "Mocha" },
    tagline: { fr: "Chocolat noir et cacao en poudre", en: "Dark chocolate and cocoa powder" },
    image: "/images/drinks/moka.webp",
    accent: "#8A4B2E",
  },
  {
    id: "cinnamon",
    productSlug: "iced-cannelle",
    name: { fr: "Cannelle", en: "Cinnamon" },
    tagline: { fr: "Cannelle de Ceylan et cardamome", en: "Ceylon cinnamon and cardamom" },
    image: "/images/drinks/cannelle.webp",
    accent: "#A9532A",
  },
  {
    id: "amlou",
    productSlug: "chocolat-amlou",
    name: { fr: "Amlou", en: "Amlou" },
    tagline: { fr: "Chocolat chaud, amande, argan et miel", en: "Hot chocolate, almond, argan and honey" },
    image: "/images/drinks/amlou.webp",
    accent: "#C99A5B",
  },
];

