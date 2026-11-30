import type { CSSProperties } from "react";
import { Accessibility, Car, Check, ChefHat, Minus, Sofa, Umbrella, Volume2, Wifi, Zap } from "lucide-react";
import { amenities, dateForm, included, pages, shared } from "../content/siteConfig";
import { DateForm } from "./DateForm";
import { Marked } from "./Marked";
import { Picture } from "./Picture";
import { SectionHeading } from "./SectionHeading";

const delay = (i: number) => ({ "--reveal-delay": `${i * 70}ms` }) as CSSProperties;

/* ───────────── Incluso x à parte ───────────── */

export function IncludedSection() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading title={included.title} text={included.text} />
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <div data-reveal>
            <h3 className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-accent">{included.includedTitle}</h3>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {included.includedItems.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3.5">
                  <Check aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={delay(1)}>
            <h3 className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">{included.extraTitle}</h3>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {included.extraItems.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3.5 text-ink-soft">
                  <Minus aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-sm text-ink-soft" data-reveal>
          {included.note}
        </p>
      </div>
    </section>
  );
}

/* ───────────── E se chover? ───────────── */

export function RainSection() {
  const rain = pages.home.rain;
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div data-reveal>
          <Picture
            src={rain.image}
            alt={rain.imageAlt}
            width={4}
            height={5}
            sizes="(min-width: 768px) 520px, 100vw"
            className="max-h-[560px]"
          />
        </div>
        <SectionHeading title={rain.title} text={rain.text} />
      </div>
    </section>
  );
}

/* ───────────── Estrutura ───────────── */

const icons = {
  car: Car,
  umbrella: Umbrella,
  zap: Zap,
  accessibility: Accessibility,
  sofa: Sofa,
  chefHat: ChefHat,
  wifi: Wifi,
  volume: Volume2,
};

export function AmenitiesGrid() {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {amenities.map((item, i) => {
        const Icon = icons[item.icon];
        return (
          <li key={item.label} data-reveal style={delay(i % 4)}>
            <Icon aria-hidden="true" strokeWidth={1.25} className="h-8 w-8 text-accent" />
            <h3 className="mt-4 font-sans text-base font-semibold">
              <Marked text={item.label} />
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              <Marked text={item.detail} />
            </p>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────── Chamada final com o formulário ───────────── */

export function FinalCta({ defaultType = "" }: { defaultType?: string }) {
  return (
    <section className="on-dark bg-night py-20 text-cream md:py-28" aria-labelledby="consultar-data-titulo">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
        <SectionHeading eyebrow={shared.finalCtaEyebrow} title={dateForm.title} text={dateForm.text} tone="dark" id="consultar-data-titulo" />
        <div className="bg-cream p-6 text-ink sm:p-8" data-reveal>
          <DateForm defaultType={defaultType} />
        </div>
      </div>
    </section>
  );
}
