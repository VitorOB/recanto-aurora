import { useRef, useState, type CSSProperties } from "react";
import { business, testimonials, ui } from "../content/siteConfig";
import { SectionHeading } from "./SectionHeading";
import { textLink } from "./buttons";

/** Depoimentos: deslizar no celular (com indicadores), grade no desktop. */
export function Testimonials({ title, cta }: { title: string; cta?: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    if (!card) return;
    setActive(Math.round(track.scrollLeft / (card.offsetWidth + 16)));
  };

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (track && card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={title} />
          {cta && (
            <a href={business.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} self-start md:self-auto`} data-reveal>
              {cta}
              <span className="sr-only"> {ui.opensNewTab}</span>
            </a>
          )}
        </div>

        <ul
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
        >
          {testimonials.map((item, i) => (
            <li
              key={item.name}
              className="flex w-[85%] shrink-0 snap-center flex-col justify-between bg-cream p-7 md:w-auto md:p-8"
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
            >
              <blockquote>
                <p className="font-serif text-[1.15rem] leading-relaxed md:text-[1.3rem]">“{item.quote}”</p>
              </blockquote>
              <div className="mt-8">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-sm text-ink-soft">{item.event}</p>
                {item.illustrative && (
                  <p className="mt-4 inline-block border border-dashed border-ink-soft/50 px-2 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                    {ui.illustrativeTag}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center gap-1 md:hidden">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${ui.testimonialsGoTo} ${i + 1}`}
              aria-current={active === i ? "true" : undefined}
              className="inline-flex h-11 w-11 items-center justify-center"
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${active === i ? "w-6 bg-ink" : "w-2 bg-ink/30"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
