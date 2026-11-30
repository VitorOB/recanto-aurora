import { Marked } from "./Marked";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  id?: string;
  tone?: "light" | "dark";
}

export function SectionHeading({ eyebrow, title, text, align = "left", id, tone = "light" }: SectionHeadingProps) {
  const center = align === "center" ? "mx-auto text-center" : "";
  const muted = tone === "dark" ? "text-cream/75" : "text-ink-soft";
  return (
    <div className={`max-w-2xl ${center}`} data-reveal>
      {eyebrow && (
        <p className={`mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] ${tone === "dark" ? "text-accent-soft" : "text-accent"}`}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-[1.75rem] leading-[1.18] md:text-[2.6rem]">
        <Marked text={title} />
      </h2>
      {text && (
        <p className={`mt-5 text-base leading-relaxed md:text-lg ${muted}`}>
          <Marked text={text} />
        </p>
      )}
    </div>
  );
}
