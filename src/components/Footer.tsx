import { Link } from "react-router";
import { business, nav, navCta, proof, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { isFilled } from "../lib/text";
import { Marked } from "./Marked";

export function Footer() {
  const { address } = business;
  const link = "text-porcelain/75 transition-colors duration-200 hover:text-porcelain";
  const heading = "font-serif text-[1.05rem] italic text-champagne";

  return (
    <footer className="on-dark overflow-hidden bg-forest-deep text-porcelain">
      <div className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:px-14 lg:pt-32">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-porcelain/75">{business.shortDescription}</p>
            <p className="mt-6 text-[0.95rem] text-porcelain/80">
              <span aria-hidden="true" className="text-champagne">★ </span>
              <Marked text={proof.googleRating} /> {proof.ratingLabel}
              <span className="mx-3 inline-block h-3 w-px bg-porcelain/25 align-middle" aria-hidden="true" />
              <Marked text={proof.eventsCount} /> {proof.eventsLabel}
            </p>
          </div>

          <nav aria-label={ui.footer.navTitle} className="md:col-span-3">
            <h2 className={heading}>{ui.footer.navTitle}</h2>
            <ul className="mt-5 space-y-2.5">
              {[...nav, navCta].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className={heading}>{ui.footer.contactTitle}</h2>
            {/* NAP: mesmo nome, endereço e telefone do Perfil da Empresa no Google */}
            <address className="mt-5 space-y-3 not-italic leading-relaxed text-porcelain/75">
              <p>
                <Marked text={address.street} />, <Marked text={address.neighborhood} />
                <br />
                <Marked text={address.city} /> – <Marked text={address.state} />, <Marked text={address.postalCode} />
              </p>
              <p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>
                  <Marked text={business.phoneDisplay} />
                  <span className="sr-only"> {ui.opensWhatsapp}</span>
                </a>
              </p>
              <p>
                {isFilled(business.email) ? (
                  <a href={`mailto:${business.email}`} className={link}>
                    {business.email}
                  </a>
                ) : (
                  <Marked text={business.email} />
                )}
              </p>
              <p className="text-[0.95rem]">{business.openingHoursText}</p>
              <p className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${link} underline decoration-porcelain/30 underline-offset-4`}>
                  {ui.footer.directions}
                  <span className="sr-only"> {ui.opensNewTab}</span>
                </a>
                {isFilled(business.instagramUrl) && (
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className={`${link} underline decoration-porcelain/30 underline-offset-4`}>
                    {business.instagramLabel}
                    <span className="sr-only"> {ui.opensNewTab}</span>
                  </a>
                )}
              </p>
            </address>
          </div>
        </div>

        {/* Assinatura editorial: o nome do espaço em tamanho de capa */}
        <p aria-hidden="true" className="mt-20 select-none whitespace-nowrap font-serif text-[17vw] leading-[0.85] tracking-[-0.03em] text-porcelain/[0.08] lg:mt-28 lg:text-[14.5vw] 2xl:text-[13rem]">
          {business.name}
        </p>
      </div>

      <div className="border-t border-porcelain/10">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-3 px-5 py-7 pb-28 text-[0.85rem] text-porcelain/60 sm:px-8 md:flex-row md:items-center md:justify-between md:pb-7 lg:px-14">
          <p>
            © {business.name}. {ui.footer.rights}
          </p>
          <p>
            {ui.footer.creditPrefix}{" "}
            <a
              href={ui.footer.creditUrl}
              target="_blank"
              rel="noopener"
              className="text-porcelain/90 underline decoration-champagne/50 underline-offset-4 transition-colors hover:decoration-champagne"
            >
              {ui.footer.creditName}
              <span className="sr-only"> {ui.opensNewTab}</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
