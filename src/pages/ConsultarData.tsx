import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { business, dateForm, navCta, pages, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { isFilled } from "../lib/text";
import { btn, textLink } from "../components/buttons";
import { DateForm } from "../components/DateForm";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { Label } from "../components/SectionHeading";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

const page = pages.consultarData;

export default function ConsultarData() {
  const { address } = business;
  const item = "flex items-start gap-5 border-b border-porcelain/15 py-6";
  const icon = "mt-1 h-5 w-5 shrink-0 text-champagne";
  const title = "font-serif text-[1.05rem] italic text-champagne";

  return (
    <>
      <PageHero hero={page.hero} crumb={navCta.label} />

      <section className="py-24 lg:py-36">
        <div className="mx-auto grid max-w-[88rem] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
          <div className="lg:col-span-7" role="region" aria-labelledby="form-titulo" data-reveal>
            <Label>{page.formLabel}</Label>
            <h2 id="form-titulo" className="mt-6 text-[2.3rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]">
              {dateForm.title}
            </h2>
            <p className="mt-6 max-w-xl leading-[1.75] text-ink-soft">{dateForm.text}</p>
            <div className="mt-12 max-w-2xl">
              <DateForm />
            </div>
          </div>

          {/* Contato: painel verde que avança sobre a coluna no desktop */}
          <aside
            aria-labelledby="contato-titulo"
            className="on-dark self-start bg-forest p-8 text-porcelain sm:p-10 lg:col-span-4 lg:col-start-9 lg:-mt-56 lg:p-12"
            data-reveal
          >
            <Label tone="dark">{page.contactLabel}</Label>
            <h2 id="contato-titulo" className="mt-5 text-[2.1rem] leading-tight">
              {page.contactTitle}
            </h2>
            {/* NAP: mesmo nome, endereço e telefone do Perfil da Empresa no Google */}
            <address className="mt-6 border-t border-porcelain/15 not-italic">
              <div className={item}>
                <MapPin aria-hidden="true" strokeWidth={1.25} className={icon} />
                <div>
                  <h3 className={title}>{page.addressTitle}</h3>
                  <p className="mt-1.5 leading-relaxed text-porcelain/85">
                    {business.name}
                    <br />
                    <Marked text={address.street} />, <Marked text={address.neighborhood} />
                    <br />
                    <Marked text={address.city} /> – <Marked text={address.state} />, <Marked text={address.postalCode} />
                  </p>
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 text-porcelain`}>
                    {ui.footer.directions}
                    <span className="sr-only"> {ui.opensNewTab}</span>
                  </a>
                </div>
              </div>
              <div className={item}>
                <Phone aria-hidden="true" strokeWidth={1.25} className={icon} />
                <div>
                  <h3 className={title}>{page.phoneTitle}</h3>
                  <p className="mt-1.5 text-porcelain/85">
                    <Marked text={business.phoneDisplay} />
                  </p>
                </div>
              </div>
              <div className={item}>
                <Mail aria-hidden="true" strokeWidth={1.25} className={icon} />
                <div>
                  <h3 className={title}>{page.emailTitle}</h3>
                  <p className="mt-1.5 text-porcelain/85">
                    {isFilled(business.email) ? (
                      <a href={`mailto:${business.email}`} className="underline underline-offset-4">
                        {business.email}
                      </a>
                    ) : (
                      <Marked text={business.email} />
                    )}
                  </p>
                </div>
              </div>
              <div className={item}>
                <Clock aria-hidden="true" strokeWidth={1.25} className={icon} />
                <div>
                  <h3 className={title}>{page.hoursTitle}</h3>
                  <p className="mt-1.5 text-porcelain/85">{business.openingHoursText}</p>
                </div>
              </div>
            </address>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.champagne} mt-10 w-full`}>
              <WhatsAppIcon />
              {page.whatsappCta}
              <span className="sr-only"> {ui.opensWhatsapp}</span>
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
