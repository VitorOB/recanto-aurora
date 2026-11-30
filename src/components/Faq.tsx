import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "../content/siteConfig";
import { Marked } from "./Marked";
import { SectionHeading } from "./SectionHeading";

/** Acordeão acessível: botões com aria-expanded, abre e fecha com Enter ou Espaço. */
export function Faq({ title, items }: { title: string; items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="py-20 md:py-28" aria-labelledby={`${baseId}-title`}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8">
        <SectionHeading title={title} id={`${baseId}-title`} />
        <ul className="border-t border-line" data-reveal>
          {items.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li key={item.question} className="border-b border-line">
                <h3 className="font-sans text-base font-semibold md:text-[1.05rem]">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span>{item.question}</span>
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-soft)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 pr-8 leading-relaxed text-ink-soft">
                      <Marked text={item.answer} />
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
