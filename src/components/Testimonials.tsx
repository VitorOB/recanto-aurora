import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { business, shared, testimonials, ui } from "../content/siteConfig";
import { fillTemplate } from "../lib/whatsapp";
import { textLink } from "./buttons";
import { Label } from "./SectionHeading";

/**
 * Depoimentos: uma citação grande por vez, com setas e deslize.
 * Todas ficam no HTML (empilhadas); só a atual aparece.
 */
export function Testimonials({ title, cta }: { title: string; cta?: string }) {
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const total = testimonials.length;
  const go = (step: number) => setActive((current) => (current + step + total) % total);

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") start.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (start.current === null) return;
    const dx = event.clientX - start.current;
    start.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const control =
    "inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition-[background-color,border-color,color,transform] duration-200 hover:border-forest hover:bg-forest hover:text-porcelain active:scale-[0.96]";

  return (
    <section className="py-28 lg:py-40" aria-labelledby="depoimentos-titulo">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
        <div className="lg:col-span-4" data-reveal>
          <Label>{shared.testimonialsLabel}</Label>
          <h2 id="depoimentos-titulo" className="mt-6 text-[2.2rem] leading-[1.08] sm:text-5xl">
            {title}
          </h2>
          {cta && (
            <a href={business.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-8`}>
              {cta}
              <span className="sr-only"> {ui.opensNewTab}</span>
            </a>
          )}
        </div>

        <div className="lg:col-span-7 lg:col-start-6" data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <div
            className="grid touch-pan-y"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (start.current = null)}
          >
            {testimonials.map((item, i) => {
              const isActive = i === active;
              return (
                <figure
                  key={item.name}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={`col-start-1 row-start-1 transition-[opacity,transform] duration-700 ease-out ${
                    isActive ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <span aria-hidden="true" className="block font-serif text-[5rem] leading-[0.6] text-champagne">
                    “
                  </span>
                  <blockquote>
                    <p className="mt-4 font-serif text-[1.65rem] italic leading-[1.35] sm:text-[2.2rem] lg:text-[2.6rem]">{item.quote}</p>
                  </blockquote>
                  <figcaption className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <span>
                      <span className="block font-medium">{item.name}</span>
                      <span className="block text-[0.95rem] text-ink-soft">{item.event}</span>
                    </span>
                    {item.illustrative && (
                      <span className="rounded-full border border-dashed border-ink/30 px-3 py-1 text-[0.8rem] text-ink-soft">
                        {ui.illustrativeTag}
                      </span>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-12 flex items-center gap-4">
            <button type="button" onClick={() => go(-1)} aria-label={ui.testimonialsPrev} className={control}>
              <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={ui.testimonialsNext} className={control}>
              <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <p className="ml-3 font-serif text-[1.05rem] italic tabular-nums text-ink-soft" aria-live="polite">
              {fillTemplate(ui.gallery.counter, { atual: String(active + 1), total: String(total) })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
