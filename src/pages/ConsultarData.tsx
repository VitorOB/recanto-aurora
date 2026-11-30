import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { business, dateForm, navCta, pages, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { isFilled } from "../lib/text";
import { btn, textLink } from "../components/buttons";
import { DateForm } from "../components/DateForm";
import { Marked } from "../components/Marked";
import { PageHero } from "../components/PageHero";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

const page = pages.consultarData;

export default function ConsultarData() {
  const { address } = business;
  const item = "flex items-start gap-4 border-b border-line py-5";
  const icon = "mt-0.5 h-5 w-5 shrink-0 text-accent";
  const title = "text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink-soft";

  return (
    <>
      <PageHero hero={page.hero} crumb={navCta.label} />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:px-8">
          <div aria-labelledby="form-titulo" role="region">
            <h2 id="form-titulo" className="text-[1.75rem] leading-[1.18] md:text-[2.4rem]">
              {dateForm.title}
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{dateForm.text}</p>
            <div className="mt-8 border border-line bg-sand/50 p-6 sm:p-8">
              <DateForm />
            </div>
          </div>

          <aside aria-labelledby="contato-titulo">
            <h2 id="contato-titulo" className="text-[1.75rem] leading-[1.18] md:text-[2.4rem]">
              {page.contactTitle}
            </h2>
            {/* NAP: mesmo nome, endereço e telefone do Perfil da Empresa no Google */}
            <address className="mt-6 border-t border-line not-italic">
              <div className={item}>
                <MapPin aria-hidden="true" strokeWidth={1.5} className={icon} />
                <div>
                  <h3 className={title}>{page.addressTitle}</h3>
                  <p className="mt-1.5 leading-relaxed">
                    {business.name}
                    <br />
                    <Marked text={address.street} />, <Marked text={address.neighborhood} />
                    <br />
                    <Marked text={address.city} /> – <Marked text={address.state} />, <Marked text={address.postalCode} />
                  </p>
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3`}>
                    {ui.footer.directions}
                    <span className="sr-only"> {ui.opensNewTab}</span>
                  </a>
                </div>
              </div>
              <div className={item}>
                <Phone aria-hidden="true" strokeWidth={1.5} className={icon} />
                <div>
                  <h3 className={title}>{page.phoneTitle}</h3>
                  <p className="mt-1.5">
                    <Marked text={business.phoneDisplay} />
                  </p>
                </div>
              </div>
              <div className={item}>
                <Mail aria-hidden="true" strokeWidth={1.5} className={icon} />
                <div>
                  <h3 className={title}>{page.emailTitle}</h3>
                  <p className="mt-1.5">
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
                <Clock aria-hidden="true" strokeWidth={1.5} className={icon} />
                <div>
                  <h3 className={title}>{page.hoursTitle}</h3>
                  <p className="mt-1.5">{business.openingHoursText}</p>
                </div>
              </div>
            </address>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-8 w-full`}>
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
