import type { ReactNode } from "react";
import { Marked } from "./Marked";

/** Rótulo pequeno acima do título: fio dourado + palavra em itálico. */
export function Label({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`flex items-center gap-4 font-serif text-[1.05rem] italic ${tone === "dark" ? "text-champagne" : "text-gold"}`}>
      <span aria-hidden="true" className="h-px w-10 bg-current" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  label?: string;
  title: string;
  text?: string;
  id?: string;
  tone?: "light" | "dark";
  size?: "lg" | "md";
  className?: string;
}

export function SectionHeading({ label, title, text, id, tone = "light", size = "lg", className = "" }: SectionHeadingProps) {
  const muted = tone === "dark" ? "text-porcelain/75" : "text-ink-soft";
  return (
    <div className={`max-w-2xl ${className}`} data-reveal>
      {label && <Label tone={tone}>{label}</Label>}
      <h2
        id={id}
        className={`mt-6 leading-[1.06] ${size === "lg" ? "text-[2.35rem] sm:text-5xl lg:text-[4rem]" : "text-[2rem] sm:text-[2.6rem] lg:text-5xl"}`}
      >
        <Marked text={title} />
      </h2>
      {text && (
        <p className={`mt-6 max-w-xl text-[1.0625rem] leading-[1.75] ${muted}`}>
          <Marked text={text} />
        </p>
      )}
    </div>
  );
}
