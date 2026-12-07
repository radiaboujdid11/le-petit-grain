import Image from "next/image";
import { Wheat } from "lucide-react";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/format";
import { getCategories, getProducts } from "@/lib/menu";

// Section « Nos univers » (skill, style B) : les catégories en cercles photo, liens vers le menu.
// Même règle que la page Menu : la photo du premier produit de la catégorie qui en a une.
export async function Categories() {
  const locale = (await rootLocale()) as Locale;
  const t = await getTranslations("Home");
  const [categories, products] = await Promise.all([getCategories(locale), getProducts(locale)]);
  const photoOf = (slug: string) => products.find((p) => p.category.slug === slug && p.image_url);

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-20 md:px-8">
      <SectionTitle intro={t("categoriesIntro")}>{t("categoriesTitle")}</SectionTitle>
      <ul className="grid grid-cols-3 gap-y-12 md:grid-cols-6">
        {categories.map((category) => {
          const photo = photoOf(category.slug);
          return (
            <li key={category.slug}>
              <Link
                href={`/menu#cat-${category.slug}`}
                className="group flex flex-col items-center gap-4 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
              >
                {/* Cercle photo + anneau Caramel décalé, comme sur la page Menu */}
                <span className="relative h-24 w-24 md:h-28 md:w-28">
                  <span
                    className="absolute -inset-1.5 rounded-full border border-caramel transition-colors duration-300 group-hover:border-cream"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full bg-chocolate">
                    {photo?.image_url ? (
                      <Image
                        src={photo.image_url}
                        alt=""
                        fill
                        sizes="112px"
                        quality={90}
                        className="photo object-cover transition-transform duration-600 ease-brand group-hover:scale-[1.06]"
                      />
                    ) : (
                      <Wheat className="h-8 w-8 text-toffee" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </span>
                </span>
                <span className="text-xs uppercase tracking-[0.15em] text-vanilla/90">{category.name}</span>
                <span className="text-xs tracking-[0.1em] text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {t("discover")} →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
