import type { CSSProperties } from "react";
import { Link } from "react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { business, navCta, pages, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { isFilled } from "../lib/text";
import { btn, textLink } from "../components/buttons";
import { DateForm } from "../components/DateForm";
import { Marked } from "../components/Marked";
import { Picture } from "../components/Picture";
import { Label } from "../components/SectionHeading";
import { sizes } from "../lib/images";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

const page = pages.consultarData;
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function ConsultarData() {
  const { address } = business;
  const item = "flex items-start gap-5 border-b border-porcelain/15 py-6";
  const icon = "mt-1 h-5 w-5 shrink-0 text-champagne";
  const title = "font-serif text-[1.05rem] italic text-champagne";

  return (
    <>
      {/* Topo curto: título e formulário já na primeira tela */}
      <section className="on-dark bg-forest pb-16 pt-28 text-porcelain sm:pt-32 lg:pb-24 lg:pt-40">
        <div className="mx-auto grid max-w-[88rem] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
          <div className="lg:col-span-5 lg:pt-4">
            <nav aria-label={ui.breadcrumbLabel} className="hero-in text-[0.85rem] text-porcelain/80" style={delay(0)}>
              <ol className="flex items-center gap-2.5">
                <li>
                  <Link to="/" className="transition-colors hover:text-porcelain">
                    {ui.homeCrumb}
                  </Link>
                </li>
                <li aria-hidden="true" className="h-px w-5 bg-porcelain/50" />
                <li aria-current="page" className="text-porcelain">
                  {navCta.label}
                </li>
              </ol>
            </nav>
            <h1 className="hero-in mt-6 max-w-[14ch] text-[2.4rem] leading-[1.04] sm:text-6xl lg:text-[4.2rem]" style={delay(80)}>
              <Marked text={page.hero.title} />
            </h1>
            <p className="hero-in mt-5 max-w-md leading-[1.7] text-porcelain/85 sm:text-lg" style={delay(160)}>
              <Marked text={page.hero.subtitle} />
            </p>
          </div>
          <div
            className="hero-in bg-porcelain p-6 text-ink sm:p-10 lg:col-span-6 lg:col-start-7 lg:p-12"
            role="region"
            aria-label={page.formLabel}
            style={delay(240)}
          >
            <DateForm />
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:px-14">
          <div className="relative hidden min-h-[28rem] lg:col-span-6 lg:block" data-reveal="image">
            <Picture src={page.hero.image} alt={page.hero.imageAlt} sizes="50vw" widths={sizes.card} fill shape="rect" />
          </div>

          {/* Contato: painel verde que avança sobre a coluna no desktop */}
          <aside
            aria-labelledby="contato-titulo"
            className="on-dark bg-forest p-8 text-porcelain sm:p-10 lg:col-span-5 lg:col-start-8 lg:p-12"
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
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.outlineLight} mt-10 w-full`}>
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
