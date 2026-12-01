import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";
import type { PageHero as HeroData } from "../content/siteConfig";
import { ui } from "../content/siteConfig";
import { imageUrl, sizes } from "../lib/images";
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

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Parallax leve: a foto rola mais devagar que a página. Desligado com "reduzir movimento". */
function useParallax(factor: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      el.style.transform = `translate3d(0, ${y * factor}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [factor]);
  return ref;
}

export function PageHero({ hero, variant = "page", crumb, children }: PageHeroProps) {
  const home = variant === "home";
  const parallaxRef = useParallax(0.28);

  return (
    <section
      className={`on-dark relative isolate flex items-end overflow-hidden bg-forest-deep text-porcelain ${
        home ? "min-h-[100svh]" : "min-h-[78svh]"
      }`}
    >
      {/* Foto (ou vídeo) em tela cheia, com parallax no invólucro e zoom lento na entrada */}
      <div ref={parallaxRef} className="absolute inset-x-0 -top-[6%] -z-10 h-[112%] will-change-transform">
        <div className="hero-zoom absolute inset-0">
          {hero.video ? (
            <video
              className="h-full w-full object-cover"
              src={hero.video}
              poster={imageUrl(hero.image, 1600)}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          ) : (
            <Picture src={hero.image} alt={hero.imageAlt} sizes="100vw" widths={sizes.hero} fill priority shape="rect" className="!rounded-none" />
          )}
        </div>
      </div>
      {/* Camada escura suave: mais densa embaixo, onde está o texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(20_43_34/0.55)_0%,rgb(20_43_34/0.15)_32%,rgb(20_43_34/0.5)_62%,rgb(20_43_34/0.9)_100%)] lg:bg-[linear-gradient(180deg,rgb(20_43_34/0.5)_0%,rgb(20_43_34/0.1)_30%,rgb(20_43_34/0.45)_62%,rgb(20_43_34/0.88)_100%),linear-gradient(90deg,rgb(20_43_34/0.6)_0%,rgb(20_43_34/0.2)_45%,transparent_70%)]"
      />

      <div className={`mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-14 ${home ? "pb-9 pt-28 sm:pb-16 lg:pb-20" : "pb-12 pt-36 lg:pb-16"}`}>
        {crumb && (
          <nav aria-label={ui.breadcrumbLabel} className="hero-in mb-8 text-[0.85rem] text-porcelain/80" style={delay(0)}>
            <ol className="flex items-center gap-2.5">
              <li>
                <Link to="/" className="transition-colors hover:text-porcelain">
                  {ui.homeCrumb}
                </Link>
              </li>
              <li aria-hidden="true" className="h-px w-5 bg-porcelain/50" />
              <li aria-current="page" className="text-porcelain">
                {crumb}
              </li>
            </ol>
          </nav>
        )}
        <p className="hero-in flex items-center gap-4 font-serif text-[1.05rem] italic text-porcelain/90" style={delay(80)}>
          {/* fio champanhe + rótulo claro: legível sobre qualquer foto */}
          <span aria-hidden="true" className="h-px w-10 bg-champagne" />
          <Marked text={hero.eyebrow} />
        </p>
        <h1
          className={`hero-in mt-5 max-w-[14ch] leading-[1.02] ${
            home ? "text-[2.85rem] sm:text-7xl lg:text-[6.4rem]" : "text-[2.5rem] sm:text-6xl lg:text-[5rem]"
          }`}
          style={delay(160)}
        >
          <Marked text={hero.title} />
        </h1>
        <div className={home ? "lg:flex lg:items-end lg:justify-between lg:gap-16" : ""}>
          <p className="hero-in mt-6 max-w-xl text-[1.02rem] leading-[1.7] text-porcelain/85 sm:text-lg" style={delay(320)}>
            <Marked text={hero.subtitle} />
          </p>
          {children && (
            <div className="hero-in" style={delay(440)}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
