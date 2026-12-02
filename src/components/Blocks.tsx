import type { CSSProperties } from "react";
import { Accessibility, Car, Check, ChefHat, Minus, Sofa, Umbrella, Volume2, Wifi, Zap } from "lucide-react";
import { amenities, business, dateForm, included, pages, shared, ui } from "../content/siteConfig";
import { sizes } from "../lib/images";
import { whatsappLink } from "../lib/whatsapp";
import { DateForm } from "./DateForm";
import { Marked } from "./Marked";
import { Picture } from "./Picture";
import { Label, SectionHeading } from "./SectionHeading";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/* ───────────── Incluso x à parte (seção verde inteira) ───────────── */

export function IncludedSection() {
  return (
    <section className="on-dark bg-forest py-28 text-porcelain lg:py-40">
      <div className="mx-auto grid max-w-[88rem] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
        <div className="lg:col-span-5">
          <SectionHeading label={included.label} title={included.title} text={included.text} tone="dark" size="md" />
          <p className="mt-10 max-w-md border-l border-champagne/50 pl-5 font-serif text-[1.1rem] italic text-porcelain/75" data-reveal>
            {included.note}
          </p>
        </div>
        <div className="grid gap-14 sm:grid-cols-2 sm:gap-10 lg:col-span-6 lg:col-start-7">
          <div data-reveal>
            <h3 className="font-serif text-[1.6rem]">{included.includedTitle}</h3>
            <ul className="mt-6 border-t border-porcelain/15">
              {included.includedItems.map((item) => (
                <li key={item} className="flex items-start gap-3.5 border-b border-porcelain/15 py-4 text-porcelain/90">
                  <Check aria-hidden="true" strokeWidth={1.25} className="mt-1 h-[1.1rem] w-[1.1rem] shrink-0 text-champagne" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={delay(120)}>
            <h3 className="font-serif text-[1.6rem] italic text-porcelain/80">{included.extraTitle}</h3>
            <ul className="mt-6 border-t border-porcelain/15">
              {included.extraItems.map((item) => (
                <li key={item} className="flex items-start gap-3.5 border-b border-porcelain/15 py-4 text-porcelain/70">
                  <Minus aria-hidden="true" strokeWidth={1.25} className="mt-1 h-[1.1rem] w-[1.1rem] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── E se chover? Foto de largura total com painel sobreposto ───────────── */

export function RainSection() {
  const rain = pages.home.rain;
  return (
    <section className="relative">
      <div className="relative h-[72svh] min-h-[420px] lg:h-[92vh]">
        <Picture src={rain.image} alt={rain.imageAlt} sizes="100vw" widths={sizes.hero} fill reveal className="!rounded-none" />
      </div>
      <div className="relative mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <div
          className="-mt-28 bg-porcelain p-8 shadow-[0_30px_60px_-40px_rgb(20_43_34/0.45)] sm:p-12 lg:absolute lg:bottom-16 lg:left-14 lg:mt-0 lg:w-[34rem] lg:p-14"
          data-reveal
        >
          <Label>{rain.label}</Label>
          <h2 className="mt-6 text-[2.3rem] leading-[1.05] sm:text-5xl">{rain.title}</h2>
          <p className="mt-6 leading-[1.75] text-ink-soft">
            <Marked text={rain.text} />
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Estrutura (lista com ícones finos, não cards) ───────────── */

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

export function AmenitiesList() {
  return (
    <ul className="grid border-t border-ink/15 sm:grid-cols-2">
      {amenities.map((item, i) => {
        const Icon = icons[item.icon];
        return (
          <li
            key={item.label}
            className={`flex items-start gap-5 border-b border-ink/15 py-7 ${i % 2 === 1 ? "sm:border-l sm:pl-10" : "sm:pr-10"}`}
            data-reveal
            style={delay((i % 2) * 90)}
          >
            <Icon aria-hidden="true" strokeWidth={1} className="mt-0.5 h-8 w-8 shrink-0 text-gold" />
            <div>
              <h3 className="font-serif text-[1.45rem] leading-snug">
                <Marked text={item.label} />
              </h3>
              <p className="mt-1.5 text-ink-soft">
                <Marked text={item.detail} />
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────── Chamada final com o formulário ───────────── */

export function FinalCta({ defaultType = "" }: { defaultType?: string }) {
  return (
    <section id="consultar" className="on-dark relative overflow-hidden bg-forest py-28 text-porcelain lg:py-40" aria-labelledby="consultar-data-titulo">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
        <div className="lg:col-span-5">
          <SectionHeading label={shared.finalCtaEyebrow} title={dateForm.title} text={dateForm.text} tone="dark" id="consultar-data-titulo" />
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 text-porcelain/80 underline decoration-champagne/50 underline-offset-[6px] transition-colors hover:text-porcelain"
            data-reveal
          >
            <Marked text={business.phoneDisplay} />
            <span className="sr-only"> {ui.opensWhatsapp}</span>
          </a>
        </div>
        <div className="bg-porcelain p-6 text-ink sm:p-10 lg:col-span-6 lg:col-start-7 lg:p-12" data-reveal style={delay(120)}>
          <DateForm defaultType={defaultType} />
        </div>
      </div>
    </section>
  );
}
