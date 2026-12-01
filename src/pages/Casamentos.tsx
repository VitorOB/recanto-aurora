import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { faqs, nav, pages, photos } from "../content/siteConfig";
import { FinalCta, IncludedSection } from "../components/Blocks";
import { textLink } from "../components/buttons";
import { Faq } from "../components/Faq";
import { Gallery } from "../components/Gallery";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { Picture } from "../components/Picture";
import { SectionHeading } from "../components/SectionHeading";
import { Testimonials } from "../components/Testimonials";

const page = pages.casamentos;
const weddingPhotos = photos.filter((photo) => photo.category === "cerimonia").slice(0, 6);
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
const container = "mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14";

export default function Casamentos() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[3].label} />

      {/* Introdução: foto em arco e texto deslocado */}
      <section className="overflow-hidden py-28 lg:py-44">
        <div className={`${container} grid items-center gap-16 lg:grid-cols-12 lg:gap-8`}>
          <div className="mx-auto w-[82%] max-w-[28rem] lg:col-span-5 lg:w-full">
            <Picture src={page.introImage} alt={page.introImageAlt} width={4} height={5.6} shape="arch" reveal sizes="(min-width: 1024px) 460px, 82vw" />
          </div>
          <SectionHeading label={page.introLabel} title={page.introTitle} text={page.introText} className="lg:col-span-6 lg:col-start-7" />
        </div>
      </section>

      {/* O dia: roteiro em linha do tempo, sobre fundo verde */}
      <section className="on-dark bg-forest py-28 text-porcelain lg:py-40">
        <div className={`${container} grid gap-16 lg:grid-cols-12 lg:gap-8`}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading label={page.timelineLabel} title={page.timelineTitle} text={page.timelineNote} tone="dark" size="md" />
            </div>
          </div>
          <ol className="border-t border-porcelain/15 lg:col-span-7 lg:col-start-6">
            {page.timeline.map((step, i) => (
              <li
                key={step.title}
                className="grid gap-2 border-b border-porcelain/15 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8"
                data-reveal
                style={delay((i % 3) * 80)}
              >
                <p className="font-serif text-[1.15rem] italic text-champagne">
                  <Marked text={step.time} />
                </p>
                <div>
                  <h3 className="text-[1.75rem] leading-tight">{step.title}</h3>
                  <p className="mt-2 leading-[1.75] text-porcelain/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-28 lg:py-40">
        <div className={container}>
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <SectionHeading label={page.galleryLabel} title={page.galleryTitle} className="lg:col-span-7" />
            <div className="lg:col-span-4 lg:col-start-9 lg:text-right" data-reveal>
              <Link to="/galeria" className={textLink}>
                {page.galleryCta}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.25} />
              </Link>
            </div>
          </div>
          <Gallery photos={weddingPhotos} label={page.galleryTitle} />
        </div>
      </section>

      <div className="bg-linen">
        <Testimonials title={page.testimonialsTitle} />
      </div>
      <IncludedSection />
      <Faq title={page.faqTitle} items={faqs.casamentos} image={{ src: photos[4].src, alt: photos[4].alt }} />
      <FinalCta defaultType="casamento" />
    </>
  );
}
