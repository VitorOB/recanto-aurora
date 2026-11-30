import { useCallback, useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ui, type Photo } from "../content/siteConfig";
import { imageSrcSet, imageUrl, sizes } from "../lib/images";
import { fillTemplate } from "../lib/whatsapp";

interface LightboxProps {
  photos: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const SWIPE_THRESHOLD = 50;

/**
 * Foto em tela cheia: setas, teclado (← → Esc), deslize no celular,
 * contador, legenda e fechar ao clicar fora. O foco fica preso aqui dentro.
 */
export function Lightbox({ photos, index, onChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number; dx: number; horizontal: boolean | null } | null>(null);
  const [dragX, setDragX] = useState(0);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const total = photos.length;
  const photo = photos[index];
  const loaded = loadedSrc === photo.src;
  const go = useCallback((step: number) => onChange((index + step + total) % total), [index, total, onChange]);

  // Trava a rolagem da página e devolve o foco ao fechar (tratado pela galeria).
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  // Teclado: setas, Esc e foco preso nos botões.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "Tab" && dialogRef.current) {
        const buttons = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (!dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Já baixa as fotos vizinhas, para a troca ser instantânea.
  useEffect(() => {
    for (const step of [1, -1]) {
      const next = photos[(index + step + total) % total];
      const img = new Image();
      img.sizes = "100vw";
      img.srcset = imageSrcSet(next.src, sizes.full) ?? "";
      img.src = imageUrl(next.src, 1200);
    }
  }, [index, photos, total]);

  const onTouchStart = (event: TouchEvent) => {
    const t = event.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, dx: 0, horizontal: null };
  };
  const onTouchMove = (event: TouchEvent) => {
    const start = touch.current;
    if (!start) return;
    const t = event.touches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (start.horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      start.horizontal = Math.abs(dx) > Math.abs(dy);
    }
    if (start.horizontal) {
      start.dx = dx;
      setDragX(dx);
    }
  };
  const onTouchEnd = () => {
    const end = touch.current;
    if (end?.horizontal) {
      if (end.dx <= -SWIPE_THRESHOLD) go(1);
      else if (end.dx >= SWIPE_THRESHOLD) go(-1);
    }
    touch.current = null;
    setDragX(0);
  };

  // Clique fora da foto e dos botões fecha.
  const onBackdropClick = (event: MouseEvent) => {
    if (!(event.target as HTMLElement).closest("img, button, figcaption")) onClose();
  };

  const counter = fillTemplate(ui.gallery.counter, { atual: String(index + 1), total: String(total) });
  const arrow =
    "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream backdrop-blur transition-colors hover:bg-cream/20 sm:inline-flex";

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={ui.gallery.dialogLabel}
      className="on-dark fixed inset-0 z-[60] flex flex-col bg-night text-cream"
      onClick={onBackdropClick}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4 md:px-6">
        <p className="text-sm tabular-nums tracking-wide text-cream/80" aria-live="polite" aria-atomic="true">
          {counter}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={ui.gallery.close}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-cream/10"
        >
          <X aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{ touchAction: "pan-y" }}
      >
        <button type="button" onClick={() => go(-1)} aria-label={ui.gallery.prev} className={`${arrow} left-4 md:left-6`}>
          <ChevronLeft aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>

        <figure
          className="flex h-full max-h-full w-full flex-col items-center justify-center"
          style={{
            transform: dragX ? `translateX(${dragX}px)` : undefined,
            transition: dragX ? "none" : "transform 0.3s var(--ease-soft)",
          }}
        >
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
            {!loaded && (
              <span aria-hidden="true" className="absolute h-8 w-8 animate-spin rounded-full border-2 border-cream/20 border-t-cream/70" />
            )}
            <img
              key={photo.src}
              src={imageUrl(photo.src, 1200, 78)}
              srcSet={imageSrcSet(photo.src, sizes.full, 78)}
              sizes="100vw"
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              onLoad={() => setLoadedSrc(photo.src)}
              onError={() => setLoadedSrc(photo.src)}
              draggable={false}
              className={`max-h-full w-auto max-w-full select-none object-contain transition-opacity duration-500 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
          <figcaption className="shrink-0 px-4 pb-2 pt-4 text-center">
            <span className="font-serif text-lg">{photo.caption}</span>
            <span className="mt-1 block text-[0.7rem] uppercase tracking-[0.2em] text-accent-soft">
              {ui.categories[photo.category]}
            </span>
          </figcaption>
        </figure>

        <button type="button" onClick={() => go(1)} aria-label={ui.gallery.next} className={`${arrow} right-4 md:right-6`}>
          <ChevronRight aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      {/* No celular, as setas ficam embaixo, perto do polegar */}
      <div className="flex shrink-0 items-center justify-center gap-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:hidden">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={ui.gallery.prev}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cream/10"
        >
          <ChevronLeft aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={ui.gallery.next}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cream/10"
        >
          <ChevronRight aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
