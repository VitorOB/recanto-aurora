import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import { faqs, nav, pages } from "../content/siteConfig";
import { FinalCta } from "../components/Blocks";
import { btn } from "../components/buttons";
import { Faq } from "../components/Faq";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { Picture } from "../components/Picture";

const page = pages.eventos;

export default function Eventos() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[4].label} />

      <div className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-24 px-5 md:space-y-32 md:px-8">
          {page.blocks.map((block, i) => (
            <section key={block.id} id={block.id} aria-labelledby={`${block.id}-titulo`} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className={i % 2 === 1 ? "md:order-2" : ""} data-reveal>
                <Picture src={block.image} alt={block.imageAlt} width={4} height={3} sizes="(min-width: 768px) 540px, 100vw" />
              </div>
              <div data-reveal>
                <h2 id={`${block.id}-titulo`} className="text-[1.75rem] leading-[1.18] md:text-[2.6rem]">
                  {block.title}
                </h2>
                <p className="mt-4 leading-relaxed text-ink-soft md:text-lg">{block.text}</p>
                <ul className="mt-6 space-y-3">
                  {block.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <Check aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <span>
                        <Marked text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to={`/consultar-data?tipo=${block.eventType}`} className={`${btn.outline} mt-8`}>
                  {block.cta}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <Faq title={page.faqTitle} items={faqs.eventos} />
      </div>
      <FinalCta />
    </>
  );
}
