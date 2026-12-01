import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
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

const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 0.4; // px/ms: um "peteleco" rápido também troca de foto

/**
 * Foto em tela cheia: setas, teclado (← → Esc), deslize no celular,
 * contador, legenda e fechar ao clicar fora. O foco fica preso aqui dentro.
 * Abre com fade e leve escala; a foto nova entra pelo lado da navegação.
 */
export function Lightbox({ photos, index, onChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; t: number; dx: number; horizontal: boolean | null } | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [direction, setDirection] = useState<1 | -1 | 0>(0);

  const total = photos.length;
  const photo = photos[index];
  const loaded = loadedSrc === photo.src;

  const go = useCallback(
    (step: 1 | -1) => {
      setDirection(step);
      onChange((index + step + total) % total);
    },
    [index, total, onChange],
  );

  // Trava a rolagem da página enquanto está aberto.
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
        const buttons = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button")).filter((b) => b.offsetParent !== null);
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

  /* Deslize: a foto acompanha o dedo 1:1 (transform direto, sem estado por movimento).
     Ao soltar, troca pela distância OU pela velocidade; senão volta rápido. */
  const setX = (x: number, animate: boolean) => {
    const el = figureRef.current;
    if (!el) return;
    el.style.transition = animate ? "transform 0.35s var(--ease-out)" : "none";
    el.style.transform = x ? `translate3d(${x}px,0,0)` : "";
  };
  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" || drag.current) return; // ignora segundo dedo
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, t: performance.now(), dx: 0, horizontal: null };
  };
  const onPointerMove = (event: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (d.horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) d.horizontal = Math.abs(dx) > Math.abs(dy);
    if (d.horizontal) {
      d.dx = dx;
      setX(dx, false);
    }
  };
  const onPointerEnd = (event: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (!d.horizontal) return;
    const velocity = Math.abs(d.dx) / Math.max(1, performance.now() - d.t);
    const passed = Math.abs(d.dx) > SWIPE_DISTANCE || velocity > SWIPE_VELOCITY;
    if (passed && d.dx !== 0) {
      setX(0, false);
      go(d.dx < 0 ? 1 : -1);
    } else {
      setX(0, true);
    }
  };

  // Clique fora da foto e dos botões fecha.
  const onBackdropClick = (event: MouseEvent) => {
    if (!(event.target as HTMLElement).closest("img, button, figcaption")) onClose();
  };

  const counter = fillTemplate(ui.gallery.counter, { atual: String(index + 1), total: String(total) });
  const slide =
    direction === 1
      ? "motion-safe:animate-[slide-from-right_0.45s_var(--ease-out)_both]"
      : direction === -1
        ? "motion-safe:animate-[slide-from-left_0.45s_var(--ease-out)_both]"
        : "";
  const arrow =
    "absolute top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-porcelain/25 text-porcelain transition-[background-color,border-color,transform] duration-200 hover:border-porcelain/60 hover:bg-porcelain/10 active:scale-[0.96] md:inline-flex";

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={ui.gallery.dialogLabel}
      className="on-dark fixed inset-0 z-[60] flex flex-col bg-forest-deep text-porcelain motion-safe:animate-[fade-in_0.3s_var(--ease-out)_both]"
      onClick={onBackdropClick}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4 pt-[env(safe-area-inset-top)] md:h-20 md:px-8">
        <p className="font-serif text-[1.05rem] italic tabular-nums text-porcelain/80" aria-live="polite" aria-atomic="true">
          {counter}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={ui.gallery.close}
          className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-200 hover:bg-porcelain/10"
        >
          <X aria-hidden="true" className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 md:px-28 motion-safe:animate-[lightbox-in_0.4s_var(--ease-out)_both]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        style={{ touchAction: "pan-y" }}
      >
        <button type="button" onClick={() => go(-1)} aria-label={ui.gallery.prev} className={`${arrow} left-6 lg:left-10`}>
          <ChevronLeft aria-hidden="true" className="h-6 w-6" strokeWidth={1.25} />
        </button>

        <figure ref={figureRef} className="flex h-full max-h-full w-full flex-col items-center justify-center">
          <div key={photo.src} className={`relative flex min-h-0 w-full flex-1 items-center justify-center ${slide}`}>
            {!loaded && (
              <span aria-hidden="true" className="absolute h-8 w-8 animate-spin rounded-full border border-porcelain/15 border-t-champagne" />
            )}
            <img
              src={imageUrl(photo.src, 1200, 78)}
              srcSet={imageSrcSet(photo.src, sizes.full, 78)}
              sizes="100vw"
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              onLoad={() => setLoadedSrc(photo.src)}
              onError={() => setLoadedSrc(photo.src)}
              draggable={false}
              className={`max-h-full w-auto max-w-full select-none rounded-[2px] object-contain transition-opacity duration-500 ease-out ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
          <figcaption className="shrink-0 px-4 pb-2 pt-5 text-center">
            <span className="font-serif text-[1.3rem] italic">{photo.caption}</span>
            <span className="mt-1 block text-[0.85rem] tracking-[0.04em] text-champagne">{ui.categories[photo.category]}</span>
          </figcaption>
        </figure>

        <button type="button" onClick={() => go(1)} aria-label={ui.gallery.next} className={`${arrow} right-6 lg:right-10`}>
          <ChevronRight aria-hidden="true" className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      {/* No celular, as setas ficam embaixo, perto do polegar */}
      <div className="flex shrink-0 items-center justify-center gap-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={ui.gallery.prev}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-porcelain/25 active:scale-[0.96]"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={ui.gallery.next}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-porcelain/25 active:scale-[0.96]"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
