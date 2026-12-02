import { faqs, nav, pages, photos, spaces, ui, whatsappMessages } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { AmenitiesList, FinalCta, IncludedSection, RainSection } from "../components/Blocks";
import { btn } from "../components/buttons";
import { Faq } from "../components/Faq";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { Picture } from "../components/Picture";
import { SectionHeading } from "../components/SectionHeading";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

const page = pages.espaco;
const formats = ["dinner", "cocktail", "auditorium"] as const;
const container = "mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14";
const shapes = ["arch", "rect", "soft"] as const;

export default function Espaco() {
  return (
    <>
      <PageHero hero={page.hero} crumb={nav[1].label} />

      <section className="py-28 lg:py-40">
        <div className={container}>
          <SectionHeading label={page.spacesLabel} title={page.spacesTitle} text={page.spacesText} />
          <div className="mt-20 space-y-28 lg:mt-28 lg:space-y-40">
            {spaces.map((space, i) => {
              const flip = i % 2 === 1;
              return (
                <article key={space.name} className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-12 lg:gap-8">
                  <div className={`${flip ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-6"}`}>
                    <Picture
                      src={space.image}
                      alt={space.imageAlt}
                      width={4}
                      height={shapes[i] === "arch" ? 4.8 : 3.4}
                      shape={shapes[i]}
                      reveal
                      zoom
                      sizes="(min-width: 1024px) 640px, 100vw"
                    />
                  </div>
                  {/* Texto deslocado: no desktop avança por cima da borda da foto */}
                  <div
                    className={`relative bg-porcelain lg:col-span-5 lg:py-12 ${
                      flip ? "lg:order-1 lg:col-start-1 lg:-mr-24 lg:pr-16" : "lg:col-start-7 lg:-ml-24 lg:pl-16"
                    }`}
                    data-reveal
                  >
                    <p className="font-serif text-[1.05rem] italic text-gold">{space.summary}</p>
                    <h3 className="mt-4 text-[2.4rem] leading-tight lg:text-[3.4rem]">{space.name}</h3>
                    <p className="mt-5 max-w-md leading-[1.75] text-ink-soft">{space.description}</p>
                    <table className="mt-9 w-full max-w-md border-collapse text-left">
                      <caption className="sr-only">
                        {ui.capacityLabel}: {space.name}
                      </caption>
                      <thead>
                        <tr>
                          {formats.map((format) => (
                            <th key={format} scope="col" className="pb-2 pr-3 sm:pr-4 font-serif text-[1rem] font-normal italic text-gold">
                              {ui.formatsLabel[format]}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-ink/15">
                          {formats.map((format) => (
                            <td key={format} className="pr-3 pt-3 align-top font-serif text-[1.35rem] sm:pr-4 sm:text-[1.5rem]">
                              <Marked text={space.capacity[format]} />
                              <span className="block font-sans text-[0.85rem] text-ink-soft sm:ml-1.5 sm:inline">{ui.guestsUnit}</span>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-linen py-28 lg:py-36">
        <div className={`${container} grid gap-14 lg:grid-cols-12 lg:gap-8`}>
          <SectionHeading label={page.amenitiesLabel} title={page.amenitiesTitle} size="md" className="lg:col-span-4" />
          <div className="lg:col-span-7 lg:col-start-6">
            <AmenitiesList />
          </div>
        </div>
      </section>

      <IncludedSection />
      <RainSection />

      <section className="py-28 lg:py-36">
        <div className={`${container} flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between`} data-reveal>
          <div>
            <h2 className="text-[2.3rem] leading-tight sm:text-5xl">{page.visitTitle}</h2>
            <p className="mt-4 text-ink-soft">{page.visitText}</p>
          </div>
          <a href={whatsappLink(whatsappMessages.visit)} target="_blank" rel="noopener noreferrer" className={btn.primary}>
            <WhatsAppIcon />
            {page.visitCta}
            <span className="sr-only"> {ui.opensWhatsapp}</span>
          </a>
        </div>
      </section>

      <div className="border-t border-ink/10">
        <Faq title={page.faqTitle} items={faqs.espaco} image={{ src: photos[12].src, alt: photos[12].alt }} />
      </div>
      <FinalCta />
    </>
  );
}
