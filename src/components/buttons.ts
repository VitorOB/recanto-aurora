/** Classes dos botões, para manter todos iguais. Hover só em aparelhos com mouse (Tailwind v4). */
const base =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3 text-[0.95rem] font-medium tracking-[0.02em] transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.97]";

export const btn = {
  /** Verde-floresta sobre fundo claro */
  primary: `${base} bg-forest text-porcelain hover:bg-forest-deep`,
  /** Champanhe sobre foto ou fundo escuro: o botão de maior destaque */
  champagne: `${base} bg-champagne text-ink hover:bg-champagne-light`,
  /** Contorno sobre fundo claro */
  outline: `${base} border border-ink/25 text-ink hover:border-forest hover:bg-forest hover:text-porcelain`,
  /** Contorno sobre foto ou fundo escuro */
  outlineLight: `${base} border border-porcelain/45 text-porcelain hover:border-porcelain hover:bg-porcelain hover:text-ink`,
};

/** Link de texto com sublinhado fino que cresce no hover */
export const textLink =
  "group/link inline-flex items-center gap-2.5 text-[0.98rem] font-medium bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 hover:bg-[length:0%_1px]";
