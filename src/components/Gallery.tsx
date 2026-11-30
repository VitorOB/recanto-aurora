import { useMemo, useRef, useState } from "react";
import { ui, type Photo, type PhotoCategory } from "../content/siteConfig";
import { sizes } from "../lib/images";
import { fillTemplate } from "../lib/whatsapp";
import { Lightbox } from "./Lightbox";
import { Picture } from "./Picture";

type Filter = "todos" | PhotoCategory;

interface GalleryProps {
  photos: Photo[];
  /** Mostra os botões Todos, Cerimônia, Recepção, Decoração, Espaço */
  filters?: boolean;
  /** Colunas no desktop */
  columns?: 2 | 3;
}

const categoryOrder: PhotoCategory[] = ["cerimonia", "recepcao", "decoracao", "espaco"];

/** Grade em estilo masonry, com filtros e lightbox. */
export function Gallery({ photos, filters = false, columns = 3 }: GalleryProps) {
  const [filter, setFilter] = useState<Filter>("todos");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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

  const close = () => {
    const last = openIndex;
    setOpenIndex(null);
    // Devolve o foco à foto que estava aberta (pode ter mudado com as setas).
    if (last !== null) {
      requestAnimationFrame(() => buttonRefs.current[last]?.focus({ preventScroll: false }));
    }
  };

  const columnClass = columns === 3 ? "columns-2 lg:columns-3" : "columns-2";
  const sizesAttr = columns === 3 ? "(min-width: 1024px) 380px, (min-width: 768px) 46vw, 48vw" : "(min-width: 768px) 46vw, 48vw";

  return (
    <div>
      {filters && (
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label={ui.gallery.filtersLabel}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
          >
            {options.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-11 shrink-0 rounded-full border px-5 text-[0.8rem] font-semibold tracking-wide transition-colors duration-300 ${
                    active ? "border-ink bg-ink text-cream" : "border-line text-ink-soft hover:border-ink hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-ink-soft" aria-live="polite">
            {fillTemplate(ui.gallery.showing, { total: String(visible.length) })}
          </p>
        </div>
      )}

      <ul className={`masonry ${columnClass}`} key={filter}>
        {visible.map((photo, i) => (
          <li key={photo.src} className="animate-[fade-up_0.6s_var(--ease-soft)_both]" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
            <button
              ref={(el) => {
                buttonRefs.current[i] = el;
              }}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-haspopup="dialog"
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[2px] text-left"
            >
              <Picture
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                widths={sizes.thumb}
                sizes={sizesAttr}
                imgClassName="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/70 to-transparent px-3 pb-3 pt-10 text-[0.8rem] font-medium text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {photo.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox photos={visible} index={openIndex} onChange={setOpenIndex} onClose={close} />
      )}
    </div>
  );
}
