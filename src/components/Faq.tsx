import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { shared, type FaqItem } from "../content/siteConfig";
import { Marked } from "./Marked";
import { Picture } from "./Picture";
import { Label } from "./SectionHeading";

interface FaqProps {
  title: string;
  items: FaqItem[];
  /** Foto em arco ao lado do título (desktop) */
  image?: { src: string; alt: string };
}

/** Acordeão acessível: botões com aria-expanded, abre e fecha com Enter ou Espaço. */
export function Faq({ title, items, image }: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="py-28 lg:py-36" aria-labelledby={`${baseId}-titulo`}>
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
        <div className="lg:col-span-4">
          <div data-reveal>
            <Label>{shared.faqLabel}</Label>
            <h2 id={`${baseId}-titulo`} className="mt-6 text-[2.2rem] leading-[1.08] sm:text-5xl">
              {title}
            </h2>
          </div>
          {image && (
            <Picture
              src={image.src}
              alt={image.alt}
              width={3}
              height={4}
              shape="arch"
              reveal
              sizes="(min-width: 1024px) 300px, 0px"
              className="mt-14 hidden max-w-[19rem] lg:block"
            />
          )}
        </div>

        <ul className="border-t border-ink/15 lg:col-span-7 lg:col-start-6" data-reveal>
          {items.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li key={item.question} className="border-b border-ink/15">
                <h3 className="font-sans text-[1.1rem] font-normal leading-snug sm:text-[1.2rem]">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-forest"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 ease-out ${
                        isOpen ? "rotate-45 border-forest bg-forest text-porcelain" : "border-ink/20 text-ink group-hover:border-forest"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.25} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 pr-14 leading-[1.75] text-ink-soft">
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
