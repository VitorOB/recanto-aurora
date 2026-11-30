import { faqs, nav, pages, spaces, ui, whatsappMessages } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { AmenitiesGrid, FinalCta, IncludedSection, RainSection } from "../components/Blocks";
import { btn } from "../components/buttons";
import { Faq } from "../components/Faq";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { Picture } from "../components/Picture";
import { SectionHeading } from "../components/SectionHeading";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

const page = pages.espaco;
const formats = ["dinner", "cocktail", "auditorium"] as const;

export default function Espaco() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[1].label} />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.spacesTitle} text={page.spacesText} />
          <div className="mt-14 space-y-20 md:space-y-28">
            {spaces.map((space, i) => (
              <article key={space.name} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                <div className={i % 2 === 1 ? "md:order-2" : ""} data-reveal>
                  <Picture src={space.image} alt={space.imageAlt} width={4} height={3} sizes="(min-width: 768px) 540px, 100vw" />
                </div>
                <div data-reveal>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-[1.7rem] leading-tight md:text-[2.2rem]">{space.name}</h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">{space.description}</p>
                  <table className="mt-7 w-full border-collapse text-left text-sm">
                    <caption className="sr-only">
                      {ui.capacityLabel}: {space.name}
                    </caption>
                    <thead>
                      <tr className="border-b border-ink/70">
                        {formats.map((format) => (
                          <th key={format} scope="col" className="pb-2 pr-3 font-semibold">
                            {ui.formatsLabel[format]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-line">
                        {formats.map((format) => (
                          <td key={format} className="py-3 pr-3 text-ink-soft">
                            <Marked text={space.capacity[format]} /> {ui.guestsUnit}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={page.amenitiesTitle} />
          <div className="mt-12">
            <AmenitiesGrid />
          </div>
        </div>
      </section>

      <IncludedSection />
      <RainSection />

      <section className="bg-sand py-16 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8" data-reveal>
          <div>
            <h2 className="text-[1.6rem] leading-tight md:text-[2rem]">{page.visitTitle}</h2>
            <p className="mt-2 text-ink-soft">{page.visitText}</p>
          </div>
          <a href={whatsappLink(whatsappMessages.visit)} target="_blank" rel="noopener noreferrer" className={btn.primary}>
            <WhatsAppIcon />
            {page.visitCta}
            <span className="sr-only"> {ui.opensWhatsapp}</span>
          </a>
        </div>
      </section>

      <Faq title={page.faqTitle} items={faqs.espaco} />
      <FinalCta />
    </>
  );
}
