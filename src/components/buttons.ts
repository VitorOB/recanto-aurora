/** Classes dos botões, para manter todos iguais. */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-6 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300";

export const btn = {
  primary: `${base} bg-accent text-cream hover:bg-accent-deep`,
  light: `${base} bg-cream text-ink hover:bg-sand`,
  outline: `${base} border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-cream`,
  outlineLight: `${base} border border-cream/50 text-cream hover:border-cream hover:bg-cream hover:text-ink`,
};

export const textLink =
  "inline-flex items-center gap-2 border-b border-current pb-0.5 text-sm font-semibold tracking-wide transition-opacity hover:opacity-70";
