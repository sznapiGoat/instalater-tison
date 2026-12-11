import type { Metadata } from "next";

import { CTASection } from "@/components/site/CTASection";
import { Hero } from "@/components/site/Hero";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/site/JsonLd";
import { PhotoGrid } from "@/components/site/PhotoGrid";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { Reveal } from "@/components/site/Reveal";
import { ServiceCard } from "@/components/site/ServiceCard";
import { TrustSection } from "@/components/site/TrustSection";
import { photos } from "@/lib/photos";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Instalatér a topenář ${site.city} | ${site.name}`,
  description:
    "Instalatér a topenář v Hrušovanech nad Jevišovkou a širokém okolí. Voda, topení, plyn, kanalizace, inspekce potrubí kamerou a strojní čištění odpadů do 22 metrů. Firma s dvacetiletou tradicí.",
  alternates: { canonical: "/" },
};

// První je velká (PhotoGrid feature), proto fotka na šířku s originálem 1350 px.
const showcase = [
  { ...photos.koupelnaHotova, accent: "#1E7FC2" },
  { ...photos.plynomery, accent: "#D2172E" },
  { ...photos.rozdelovacPodlahovka, accent: "#E2621B" },
  { ...photos.krbovaKamna, accent: "#E2621B" },
  { ...photos.pripojkaVykop, accent: "#103A66" },
  { ...photos.kgVeVykopu, accent: "#103A66" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Úvod", url: "/" }])} />

      <Hero />

      <section id="sluzby" className="scroll-mt-24 bg-mist py-20 sm:py-28" aria-labelledby="sluzby-nadpis">
        <div className="shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <h2 id="sluzby-nadpis" className="display-lg">
                Šest oborů, jedna dodávka a jeden člověk, kterému voláte
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md">
              <p className="lede">
                Voda, topení a plyn se v domě potkávají. Když je dělá jeden
                řemeslník, nemusíte řešit, kdo za co může.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="realizace">
        <div className="shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <h2 id="realizace" className="display-lg">
                Z vlastních zakázek
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md">
              <p className="lede">
                Fotky z hotových i rozpracovaných zakázek. Žádné katalogové
                obrázky, jen to, co jsme sami udělali.
              </p>
            </Reveal>
          </div>

          <PhotoGrid items={showcase} accent="#103A66" feature className="mt-12" />
        </div>
      </section>

      <TrustSection />
      <ProcessSteps />
      <CTASection />
    </>
  );
}
