import type { ReactNode } from "react";
import { Link } from "react-router";
import type { PageHero as HeroData } from "../content/siteConfig";
import { ui } from "../content/siteConfig";
import { sizes } from "../lib/images";
import { Marked } from "./Marked";
import { Picture } from "./Picture";

interface PageHeroProps {
  hero: HeroData;
  /** "home" ocupa a tela inteira; "page" é mais baixo */
  variant?: "home" | "page";
  /** Nome da página na trilha "Início / Página" (só páginas internas) */
  crumb?: string;
  children?: ReactNode;
}

export function PageHero({ hero, variant = "page", crumb, children }: PageHeroProps) {
  const home = variant === "home";
  return (
    <section
      className={`on-dark relative isolate flex items-end overflow-hidden bg-night text-cream ${
        home ? "min-h-[100svh]" : "min-h-[62svh] md:min-h-[68vh]"
      }`}
    >
      <Picture src={hero.image} alt={hero.imageAlt} sizes="100vw" widths={sizes.hero} fill priority className="-z-10" />
      {/* Véu escuro para o texto ter contraste sobre qualquer foto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(36_32_28/0.6)_0%,rgb(36_32_28/0.35)_30%,rgb(36_32_28/0.88)_100%)] md:bg-[linear-gradient(180deg,rgb(36_32_28/0.55)_0%,rgb(36_32_28/0.2)_30%,rgb(36_32_28/0.85)_100%),linear-gradient(90deg,rgb(36_32_28/0.55)_0%,transparent_70%)]"
      />
      <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${home ? "pb-10 pt-24 md:pb-20" : "pb-12 pt-32 md:pb-16"}`}>
        {crumb && (
          <nav aria-label={ui.breadcrumbLabel} className="mb-6 text-xs tracking-wide text-cream/80">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-cream">
                  {ui.homeCrumb}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-cream">
                {crumb}
              </li>
            </ol>
          </nav>
        )}
        <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-accent-soft md:mb-5">
          <Marked text={hero.eyebrow} />
        </p>
        <h1
          className={`max-w-3xl leading-[1.12] ${
            home ? "text-[2.05rem] sm:text-5xl md:text-[3.6rem]" : "text-[2rem] sm:text-[2.6rem] md:text-[3.2rem]"
          }`}
        >
          <Marked text={hero.title} />
        </h1>
        <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-cream/85 md:mt-5 md:text-lg">
          <Marked text={hero.subtitle} />
        </p>
        {children}
      </div>
    </section>
  );
}
