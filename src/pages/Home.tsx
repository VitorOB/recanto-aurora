import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { business, faqs, pages, photos, proof, spaces, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { FinalCta, IncludedSection, RainSection } from "../components/Blocks";
import { btn, textLink } from "../components/buttons";
import { Faq } from "../components/Faq";
import { Gallery } from "../components/Gallery";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { Picture } from "../components/Picture";
import { SectionHeading } from "../components/SectionHeading";
import { Testimonials } from "../components/Testimonials";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

const page = pages.home;
const delay = (i: number) => ({ "--reveal-delay": `${i * 80}ms` }) as CSSProperties;

/** Seis fotos variadas para a prévia (uma de cada categoria primeiro). */
const previewPhotos = photos.slice(0, 6);

export default function Home() {
  return (
    <>
      <PageHero hero={page.hero} variant="home">
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.primary} sm:px-8`}>
            <WhatsAppIcon />
            {page.primaryCta}
            <span className="sr-only"> {ui.opensWhatsapp}</span>
          </a>
          <a href="#galeria" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold tracking-wide text-cream/90 hover:text-cream sm:px-4">
            {page.secondaryCta}
            <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>
        <ul className="mt-7 flex flex-col gap-1.5 border-t border-cream/20 pr-16 pt-5 text-sm sm:pr-0 text-cream/85 sm:flex-row sm:flex-wrap sm:gap-x-6">
          <li>
            <span aria-hidden="true" className="text-accent-soft">★ </span>
            <Marked text={proof.googleRating} /> {proof.ratingLabel}
          </li>
          <li>
            <Marked text={proof.reviewCount} /> {proof.reviewsLabel}
          </li>
          <li>
            <Marked text={proof.eventsCount} /> {proof.eventsLabel}
          </li>
        </ul>
      </PageHero>

      {/* Fatos rápidos */}
      <section aria-label={business.name} className="border-b border-line">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 px-5 md:grid-cols-4 md:px-8">
          {page.facts.map((fact, i) => (
            <li
              key={fact.label}
              className={`py-8 md:py-10 ${i % 2 === 1 ? "border-l border-line pl-5 md:pl-8" : "pr-5 md:pr-8"} ${
                i >= 2 ? "border-t border-line md:border-t-0" : ""
              } ${i === 2 ? "md:border-l md:pl-8" : ""}`}
              data-reveal
              style={delay(i)}
            >
              <p className="font-serif text-[1.6rem] leading-none md:text-[2.1rem]">
                <Marked text={fact.value} />
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                <Marked text={fact.label} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Galeria curta */}
      <section id="galeria" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.gallery.title} text={page.gallery.text} />
          <div className="mt-12">
            <Gallery photos={previewPhotos} />
          </div>
          <div className="mt-10 flex justify-center" data-reveal>
            <Link to="/galeria" className={btn.outline}>
              {page.gallery.cta} ({photos.length})
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      {/* Ambientes */}
      <section className="bg-sand py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.spaces.title} text={page.spaces.text} />
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {spaces.map((space, i) => (
              <li key={space.name} data-reveal style={delay(i)}>
                <Picture src={space.image} alt={space.imageAlt} width={4} height={3} sizes="(min-width: 768px) 360px, 100vw" />
                <h3 className="mt-5 text-[1.5rem] leading-tight">{space.name}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{space.summary}</p>
                <p className="mt-3 text-sm">
                  <span className="font-semibold">{ui.capacityLabel}:</span> <Marked text={space.capacity.dinner} />{" "}
                  {ui.guestsUnit} ({ui.formatsLabel.dinner.toLowerCase()})
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-12" data-reveal>
            <Link to="/o-espaco" className={textLink}>
              {page.spaces.cta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      {/* Tipos de evento */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8">
          <SectionHeading title={page.events.title} />
          <ul className="border-t border-line" data-reveal>
            {page.events.items.map((item) => (
              <li key={item.label} className="border-b border-line">
                <Link to={item.to} className="group flex items-center justify-between gap-6 py-6">
                  <span>
                    <span className="block font-serif text-[1.4rem] leading-tight md:text-[1.75rem]">{item.label}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{item.text}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="h-6 w-6 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <IncludedSection />
      <RainSection />
      <Testimonials title={page.testimonials.title} cta={page.testimonials.cta} />

      {/* Como funciona */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.steps.title} />
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {page.steps.items.map((step, i) => (
              <li key={step.title} className="border-t border-ink/80 pt-6" data-reveal style={delay(i)}>
                <span className="font-serif text-[2.6rem] italic text-accent" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-sans text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="border-t border-line">
        <Faq title={page.faqTitle} items={faqs.home} />
      </div>
      <FinalCta />
    </>
  );
}
