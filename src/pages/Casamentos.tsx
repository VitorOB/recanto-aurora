import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { faqs, nav, pages, photos } from "../content/siteConfig";
import { FinalCta, IncludedSection } from "../components/Blocks";
import { btn } from "../components/buttons";
import { Faq } from "../components/Faq";
import { Gallery } from "../components/Gallery";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { Testimonials } from "../components/Testimonials";

const page = pages.casamentos;
const weddingPhotos = photos.filter((photo) => photo.category === "cerimonia").slice(0, 6);
const delay = (i: number) => ({ "--reveal-delay": `${(i % 3) * 80}ms` }) as CSSProperties;

export default function Casamentos() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[3].label} />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.introTitle} text={page.introText} />
        </div>
      </section>

      <section className="bg-sand py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.timelineTitle} text={page.timelineNote} />
          <ol className="mt-12 grid gap-x-8 md:grid-cols-3">
            {page.timeline.map((step, i) => (
              <li key={step.title} className="border-t border-ink/25 py-6" data-reveal style={delay(i)}>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-accent">
                  <Marked text={step.time} />
                </p>
                <h3 className="mt-2 text-[1.35rem] leading-tight">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.galleryTitle} />
          <div className="mt-12">
            <Gallery photos={weddingPhotos} />
          </div>
          <div className="mt-10 flex justify-center" data-reveal>
            <Link to="/galeria" className={btn.outline}>
              {page.galleryCta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      <Testimonials title={page.testimonialsTitle} />
      <IncludedSection />
      <Faq title={page.faqTitle} items={faqs.casamentos} />
      <FinalCta defaultType="casamento" />
    </>
  );
}
