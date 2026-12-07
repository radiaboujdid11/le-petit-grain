import { useTranslations } from "next-intl";
import { BeanIcon } from "@/components/brand/BeanIcon";

// Les 3 engagements (skill, structure n° 5) racontés comme une frise de la journée du café :
// une ligne fine traverse la section, le grain du logo marque chaque étape.
export function Reassurance() {
  const t = useTranslations("Home");
  const steps = [1, 2, 3].map((n) => ({ when: t(`why${n}When`), title: t(`why${n}Title`), text: t(`why${n}Text`) }));

  return (
    <section aria-label={t("whyTitle")} className="border-y border-caramel/30 px-6 py-20">
      <ol className="mx-auto grid max-w-5xl gap-12 md:grid-cols-3 md:gap-0">
        {steps.map(({ when, title, text }) => (
          <li key={title} className="flex flex-col items-center text-center">
            <p className="font-serif text-2xl text-toffee">{when}</p>
            {/* Segment de la frise : les segments des 3 étapes se rejoignent en une seule ligne */}
            <div className="my-6 flex w-full items-center" aria-hidden="true">
              <span className="h-px flex-1 bg-caramel/60" />
              <BeanIcon className="mx-4 h-6 w-6 text-cream" />
              <span className="h-px flex-1 bg-caramel/60" />
            </div>
            <h3 className="font-serif text-lg uppercase tracking-[0.12em] whitespace-nowrap">{title}</h3>
            <p className="mt-3 max-w-64 text-sm leading-relaxed text-vanilla/80">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
