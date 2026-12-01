import { useEffect } from "react";

/**
 * Revela elementos com [data-reveal] quando entram na tela (uma vez só).
 * O estado escondido vem do CSS e só vale com JS ativo e sem movimento reduzido.
 *
 * Fotos com cortina ([data-reveal="image"]) começam com clip-path fechado, e o Chrome
 * considera esse recorte no cálculo de visibilidade: elas nunca "entrariam" na tela.
 * Por isso observamos o elemento pai (sem recorte) e aplicamos a classe na foto.
 */
export function useReveal(key: string) {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const targets = new Map<Element, HTMLElement[]>();
    for (const el of items) {
      const watched = el.dataset.reveal === "image" ? (el.parentElement ?? el) : el;
      targets.set(watched, [...(targets.get(watched) ?? []), el]);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          targets.get(entry.target)?.forEach((el) => el.classList.add("is-visible"));
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    targets.forEach((_, target) => observer.observe(target));
    return () => observer.disconnect();
  }, [key]);
}
