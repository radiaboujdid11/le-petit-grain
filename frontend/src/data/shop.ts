// Coordonnées de la boutique (FICTIVES : Le Petit Grain est une marque inventée).
// Utilisées par le pied de page, la page Contact et le bouton WhatsApp.
// Les horaires, eux, viennent de l'admin (API /shop/info).

export const shop = {
  name: "Le Petit Grain",
  address: { street: "12, rue des Amandiers", city: "Casablanca", country: "Maroc" },
  phone: "+212 5 22 00 00 00", // numéro fictif
  email: "bonjour@lepetitgrain.example", // domaine réservé aux exemples
  whatsapp: "212600000000", // format international sans « + » (lien wa.me)
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
} as const;
