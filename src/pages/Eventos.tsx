import { Link } from "react-router";
import { Check } from "lucide-react";
import { faqs, nav, pages, photos } from "../content/siteConfig";
import { FinalCta } from "../components/Blocks";
import { btn } from "../components/buttons";
import { Faq } from "../components/Faq";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { Picture } from "../components/Picture";

const page = pages.eventos;
const container = "mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14";

/** Cada tipo de evento tem uma composição diferente, para a página ter ritmo. */
export default function Eventos() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[4].label} />

      {page.blocks.map((block, i) => {
        const dark = i === 1;
        const flip = i % 2 === 1;
        return (
          <section
            key={block.id}
            id={block.id}
            aria-labelledby={`${block.id}-titulo`}
            className={`${dark ? "on-dark bg-forest text-porcelain" : i === 2 ? "bg-linen" : ""} py-28 lg:py-40`}
          >
            <div className={`${container} grid items-center gap-12 lg:grid-cols-12 lg:gap-8`}>
              <div className={flip ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-7"}>
                <Picture
                  src={block.image}
                  alt={block.imageAlt}
                  width={4}
                  height={i === 0 ? 4.8 : 3.2}
                  shape={i === 0 ? "arch" : i === 1 ? "soft" : "rect"}
                  reveal
                  zoom
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className={i === 0 ? "mx-auto max-w-[32rem]" : ""}
                />
              </div>
              <div className={flip ? "lg:order-1 lg:col-span-5" : "lg:col-span-4 lg:col-start-9"} data-reveal>
                <h2 id={`${block.id}-titulo`} className="text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
                  {block.title}
                </h2>
                <p className={`mt-6 leading-[1.75] ${dark ? "text-porcelain/75" : "text-ink-soft"}`}>{block.text}</p>
                <ul className={`mt-8 border-t ${dark ? "border-porcelain/15" : "border-ink/15"}`}>
                  {block.bullets.map((bullet) => (
                    <li key={bullet} className={`flex items-start gap-3.5 border-b py-3.5 ${dark ? "border-porcelain/15" : "border-ink/15"}`}>
                      <Check aria-hidden="true" strokeWidth={1.25} className={`mt-1 h-[1.1rem] w-[1.1rem] shrink-0 ${dark ? "text-champagne" : "text-gold"}`} />
                      <span>
                        <Marked text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to={`/consultar-data?tipo=${block.eventType}`} className={`${dark ? btn.champagne : btn.primary} mt-10`}>
                  {block.cta}
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <Faq title={page.faqTitle} items={faqs.eventos} image={{ src: photos[13].src, alt: photos[13].alt }} />
      <FinalCta />
    </>
  );
}
