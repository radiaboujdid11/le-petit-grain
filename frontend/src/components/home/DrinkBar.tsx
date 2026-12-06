import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { DrinkShowcase } from "@/components/bar/DrinkShowcase";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Locale } from "@/lib/format";
import { getProducts } from "@/lib/menu";

// Section de l'accueil : la vitrine animée des boissons.
// Les prix et la disponibilité viennent du menu réel (même cache que la page Menu) :
// un prix changé dans l'admin s'affiche aussi ici.
export async function DrinkBar() {
  const locale = (await rootLocale()) as Locale;
  const t = await getTranslations("DrinkBar");
  const products = await getProducts(locale);
  // slug → prix en centimes, seulement pour les produits disponibles
  const prices = Object.fromEntries(products.filter((p) => p.is_available).map((p) => [p.slug, p.price_cents]));

  return (
    <section className="relative w-full overflow-hidden px-4 py-24">
      <SectionTitle intro={t("intro")}>{t("title")}</SectionTitle>
      <DrinkShowcase prices={prices} />
    </section>
  );
}
