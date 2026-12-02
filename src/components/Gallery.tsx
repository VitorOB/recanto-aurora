import { useMemo, useRef, useState } from "react";
import { ui, type Photo, type PhotoCategory } from "../content/siteConfig";
import { sizes } from "../lib/images";
import { fillTemplate } from "../lib/whatsapp";
import { Lightbox } from "./Lightbox";
import { Picture } from "./Picture";

type Filter = "todos" | PhotoCategory;

interface GalleryProps {
  photos: Photo[];
  /** Mostra os filtros Todos, Cerimônia, Recepção, Decoração, Espaço */
  filters?: boolean;
  /** Nome da lista para leitores de tela */
  label: string;
  tone?: "light" | "dark";
}

const categoryOrder: PhotoCategory[] = ["cerimonia", "recepcao", "decoracao", "espaco"];

/**
 * Mosaico de 6 em 6 no desktop: uma foto grande (7 colunas x 2 linhas),
 * duas ao lado e três embaixo. Classes fixas para o Tailwind encontrar.
 */
const mosaic = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

/** Grupos incompletos (menos de 6 fotos no fim): fotos repartem a largura, sem buraco ao lado. */
const tails: Record<number, string[]> = {
  1: ["md:col-span-12 md:row-span-2"],
  2: ["md:col-span-7 md:row-span-2", "md:col-span-5 md:row-span-2"],
  3: ["md:col-span-4 md:row-span-2", "md:col-span-4 md:row-span-2", "md:col-span-4 md:row-span-2"],
  4: ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"],
  5: ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-6", "md:col-span-6"],
};

function tileClass(i: number, total: number) {
  const tail = total % 6;
  const tailStart = total - tail;
  return tail && i >= tailStart ? tails[tail][i - tailStart] : mosaic[i % 6];
}

/**
 * Galeria: carrossel de foto grande no celular (rolagem nativa com snap)
 * e mosaico com tamanhos diferentes no desktop. Toque ou clique abre o lightbox.
 */
export function Gallery({ photos, filters = false, label, tone = "light" }: GalleryProps) {
  const [filter, setFilter] = useState<Filter>("todos");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visible = useMemo(
    () => (filter === "todos" ? photos : photos.filter((photo) => photo.category === filter)),
    [filter, photos],
  );

  const options: { id: Filter; label: string }[] = [
    { id: "todos", label: ui.gallery.all },
    ...categoryOrder
      .filter((id) => photos.some((photo) => photo.category === id))
      .map((id) => ({ id, label: ui.categories[id] })),
  ];

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setActive(0);
    trackRef.current?.scrollTo({ left: 0 });
  };

  // Foto atual do carrossel (celular), para o contador.
  const onScroll = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    const step = first.offsetWidth + 12;
    setActive(Math.min(visible.length - 1, Math.max(0, Math.round(track.scrollLeft / step))));
  };

  const close = () => {
    const last = openIndex;
    setOpenIndex(null);
    // Devolve o foco à foto que estava aberta (pode ter mudado com as setas).
    if (last !== null) requestAnimationFrame(() => buttonRefs.current[last]?.focus({ preventScroll: true }));
  };

  const dark = tone === "dark";
  const current = visible[active];

  return (
    <div>
      {filters && (
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div
            role="group"
            aria-label={ui.gallery.filtersLabel}
            className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 sm:mx-0 sm:px-0"
          >
            {options.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => changeFilter(option.id)}
                  className={`relative min-h-11 shrink-0 font-serif text-[1.35rem] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out ${
                    isActive ? "italic text-ink after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <p className="text-[0.95rem] text-ink-soft" aria-live="polite">
            {fillTemplate(ui.gallery.showing, { total: String(visible.length) })}
          </p>
        </div>
      )}

      <ul
        ref={trackRef}
        onScroll={onScroll}
        aria-label={label}
        key={filter}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-flow-dense md:grid-cols-12 md:gap-4 md:overflow-visible md:px-0 md:auto-rows-[15rem] lg:auto-rows-[19rem]"
      >
        {visible.map((photo, i) => (
          <li
            key={photo.src}
            className={`w-[82vw] shrink-0 snap-start sm:w-[60vw] md:w-auto md:motion-safe:animate-[fade-in_0.6s_var(--ease-out)_both] ${tileClass(i, visible.length)}`}
          >
            <button
              ref={(el) => {
                buttonRefs.current[i] = el;
              }}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-haspopup="dialog"
              className="group relative block aspect-[4/5] w-full cursor-zoom-in text-left md:aspect-auto md:h-full"
            >
              <Picture
                src={photo.src}
                alt={photo.alt}
                widths={i % 6 === 0 ? sizes.card : sizes.thumb}
                sizes={i % 6 === 0 ? "(min-width: 768px) 58vw, 82vw" : "(min-width: 768px) 40vw, 82vw"}
                fill
                zoom
                shape="rect"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-forest-deep/70 to-transparent px-5 pb-4 pt-14 font-serif text-[1.1rem] italic text-porcelain opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
              >
                {photo.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Contador e legenda do carrossel (só no celular) */}
      {current && (
        <div className={`mt-5 flex items-baseline justify-between gap-4 md:hidden ${dark ? "text-porcelain/80" : "text-ink-soft"}`}>
          <p className="font-serif text-[1.05rem] italic">{current.caption}</p>
          <p className="shrink-0 text-[0.9rem] tabular-nums" aria-hidden="true">
            {fillTemplate(ui.gallery.counter, { atual: String(active + 1), total: String(visible.length) })}
          </p>
        </div>
      )}
      <div aria-hidden="true" className={`mt-3 h-px md:hidden ${dark ? "bg-porcelain/15" : "bg-ink/10"}`}>
        <div
          className={`h-px transition-[width] duration-300 ease-out ${dark ? "bg-champagne" : "bg-gold"}`}
          style={{ width: `${((active + 1) / Math.max(visible.length, 1)) * 100}%` }}
        />
      </div>

      {openIndex !== null && <Lightbox photos={visible} index={openIndex} onChange={setOpenIndex} onClose={close} />}
    </div>
  );
}
