import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { faqs, pages, photos, proof, spaces, ui } from "../content/siteConfig";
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
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
const container = "mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14";

/** Seis fotos variadas para o mosaico da página inicial */
const previewPhotos = photos.slice(0, 6);

export default function Home() {
  const [first, ...rest] = spaces;

  return (
    <>
      <PageHero hero={page.hero} variant="home">
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.champagne} sm:px-8`}>
            <WhatsAppIcon />
            {page.primaryCta}
            <span className="sr-only"> {ui.opensWhatsapp}</span>
          </a>
          <span className="hidden sm:block">
            <a href="#galeria" className={btn.outlineLight}>
              {page.secondaryCta}
            </a>
          </span>
        </div>
      </PageHero>

      {/* Prova social logo abaixo da dobra */}
      <div className="border-b border-ink/10 bg-porcelain">
        <ul className={`${container} flex flex-wrap items-center gap-x-10 gap-y-2 py-5 text-[0.95rem] text-ink-soft`}>
          <li>
            <span aria-hidden="true" className="text-gold">★ </span>
            <Marked text={proof.googleRating} /> {proof.ratingLabel}
          </li>
          <li>
            <Marked text={proof.reviewCount} /> {proof.reviewsLabel}
          </li>
          <li>
            <Marked text={proof.eventsCount} /> {proof.eventsLabel}
          </li>
        </ul>
      </div>

      {/* Introdução: texto grande de um lado, foto em arco com detalhe sobreposto do outro */}
      <section className="overflow-hidden py-28 lg:py-44">
        <div className={`${container} grid items-center gap-20 lg:grid-cols-12 lg:gap-8`}>
          <div className="lg:col-span-6">
            <SectionHeading label={page.intro.label} title={page.intro.title} text={page.intro.text} />
            <div className="mt-10" data-reveal>
              <Link to="/o-espaco" className={textLink}>
                {page.intro.cta}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.25} />
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-[82%] max-w-[30rem] lg:col-span-5 lg:col-start-8 lg:w-full">
            <Picture
              src={page.intro.image}
              alt={page.intro.imageAlt}
              width={4}
              height={5.4}
              shape="arch"
              reveal
              sizes="(min-width: 1024px) 480px, 82vw"
            />
            <div className="absolute -bottom-10 -left-[18%] w-[46%] border-[6px] border-porcelain sm:-left-[24%] lg:-bottom-14">
              <Picture
                src={page.intro.detailImage}
                alt={page.intro.detailImageAlt}
                width={4}
                height={5}
                reveal
                revealDelay={350}
                widths={[320, 480]}
                sizes="220px"
              />
            </div>
          </div>
        </div>

        {/* Números do espaço, com divisórias finas */}
        <ul className={`${container} mt-28 grid grid-cols-2 lg:mt-40 lg:grid-cols-4`}>
          {page.facts.map((fact, i) => (
            <li
              key={fact.label}
              className={`border-t border-ink/15 py-7 pr-5 lg:border-l lg:border-t-0 lg:py-2 lg:pl-8 ${i === 0 ? "lg:border-l-0 lg:pl-0" : ""}`}
              data-reveal
              style={delay(i * 70)}
            >
              <p className="font-serif text-[1.45rem] leading-tight [overflow-wrap:anywhere] sm:text-[1.9rem] lg:text-[2.6rem]">
                <Marked text={fact.value} />
              </p>
              <p className="mt-2 text-[0.95rem] text-ink-soft">
                <Marked text={fact.label} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Ambientes: seção verde inteira, composição escalonada */}
      <section className="on-dark bg-forest py-28 text-porcelain lg:py-40">
        <div className={container}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading label={page.spaces.label} title={page.spaces.title} tone="dark" className="lg:col-span-7" />
            <p className="max-w-md text-porcelain/75 lg:col-span-4 lg:col-start-9" data-reveal>
              {page.spaces.text}
            </p>
          </div>

          <div className="mt-20 grid items-center gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <Picture src={first.image} alt={first.imageAlt} width={4} height={4.6} shape="arch" reveal zoom sizes="(min-width: 1024px) 640px, 100vw" />
            </div>
            <div className="lg:col-span-4 lg:col-start-8" data-reveal>
              <h3 className="text-[2.4rem] leading-tight lg:text-[3.2rem]">{first.name}</h3>
              <p className="mt-4 max-w-sm leading-[1.75] text-porcelain/75">{first.summary}</p>
              <p className="mt-6 font-serif text-[1.1rem] italic text-champagne">
                {ui.formatsLabel.dinner}: <Marked text={first.capacity.dinner} /> {ui.guestsUnit}
              </p>
            </div>
          </div>

          <div className="mt-20 grid gap-16 sm:grid-cols-2 lg:mt-32 lg:grid-cols-12 lg:gap-8">
            {rest.map((space, i) => (
              <article
                key={space.name}
                className={i === 0 ? "lg:col-span-5 lg:col-start-2" : "sm:mt-24 lg:col-span-5 lg:col-start-8 lg:mt-48"}
              >
                <Picture
                  src={space.image}
                  alt={space.imageAlt}
                  width={4}
                  height={i === 0 ? 5 : 4}
                  shape={i === 0 ? "rect" : "soft"}
                  reveal
                  zoom
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 45vw, 100vw"
                />
                <div data-reveal>
                  <h3 className="mt-8 text-[2rem] leading-tight lg:text-[2.6rem]">{space.name}</h3>
                  <p className="mt-3 max-w-sm leading-[1.75] text-porcelain/75">{space.summary}</p>
                  <p className="mt-5 font-serif text-[1.1rem] italic text-champagne">
                    {ui.formatsLabel.dinner}: <Marked text={space.capacity.dinner} /> {ui.guestsUnit}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20 lg:mt-24" data-reveal>
            <Link to="/o-espaco" className={btn.outlineLight}>
              {page.spaces.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Galeria em mosaico (desktop) / carrossel (celular) */}
      <section id="galeria" className="py-28 lg:py-40">
        <div className={container}>
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <SectionHeading label={page.gallery.label} title={page.gallery.title} text={page.gallery.text} className="lg:col-span-7" />
            <div className="lg:col-span-4 lg:col-start-9 lg:text-right" data-reveal>
              <Link to="/galeria" className={textLink}>
                {page.gallery.cta} ({photos.length})
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.25} />
              </Link>
            </div>
          </div>
          <Gallery photos={previewPhotos} label={page.gallery.title} />
        </div>
      </section>

      {/* Celebrações: lista grande ao lado de uma foto em arco */}
      <section className="bg-linen py-28 lg:py-40">
        <div className={`${container} grid gap-16 lg:grid-cols-12 lg:gap-8`}>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading label={page.events.label} title={page.events.title} size="md" />
              <Picture
                src={page.events.image}
                alt={page.events.imageAlt}
                width={3}
                height={4}
                shape="arch"
                reveal
                sizes="(min-width: 1024px) 360px, 0px"
                className="mt-14 hidden max-w-[22rem] lg:block"
              />
            </div>
          </div>
          <ul className="border-t border-ink/15 lg:col-span-6 lg:col-start-7 lg:self-center">
            {page.events.items.map((item, i) => (
              <li key={item.label} className="border-b border-ink/15" data-reveal style={delay(i * 70)}>
                <Link to={item.to} className="group flex items-center justify-between gap-6 py-8 lg:py-10">
                  <span>
                    <span className="block font-serif text-[2rem] leading-tight transition-[color,transform] duration-300 ease-out group-hover:translate-x-2 group-hover:italic group-hover:text-forest lg:text-[2.6rem]">
                      {item.label}
                    </span>
                    <span className="mt-2 block text-ink-soft">{item.text}</span>
                  </span>
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-[background-color,border-color,color] duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-porcelain">
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.25} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RainSection />
      <Testimonials title={page.testimonials.title} cta={page.testimonials.cta} />
      <IncludedSection />

      {/* Como funciona: linha do tempo (é uma sequência real, por isso numerada) */}
      <section className="bg-linen py-28 lg:py-36">
        <div className={container}>
          <SectionHeading label={page.steps.label} title={page.steps.title} size="md" />
          <ol className="relative mt-16 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-10">
            <span aria-hidden="true" className="absolute bottom-2 left-[1.15rem] top-2 w-px bg-ink/15 lg:inset-x-0 lg:bottom-auto lg:left-0 lg:top-[1.15rem] lg:h-px lg:w-auto" />
            {page.steps.items.map((step, i) => (
              <li key={step.title} className="relative pl-16 lg:pl-0 lg:pt-16" data-reveal style={delay(i * 110)}>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 inline-flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full bg-forest font-serif text-[1.05rem] italic text-champagne"
                >
                  {i + 1}
                </span>
                <h3 className="text-[1.9rem] leading-tight">{step.title}</h3>
                <p className="mt-3 max-w-sm leading-[1.75] text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq title={page.faqTitle} items={faqs.home} image={{ src: photos[6].src, alt: photos[6].alt }} />
      <FinalCta />
    </>
  );
}
