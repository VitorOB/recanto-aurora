import { Link } from "react-router";
import { business, nav, navCta, proof, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { isFilled } from "../lib/text";
import { Marked } from "./Marked";

export function Footer() {
  const { address } = business;
  return (
    <footer className="on-dark bg-night text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-10 pt-16 md:grid-cols-[1.4fr_1fr_1.2fr] md:px-8 md:pt-20">
        <div>
          <p className="font-serif text-[1.75rem]">{business.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">{business.shortDescription}</p>
          <p className="mt-6 text-sm text-cream/80">
            <span aria-hidden="true">★ </span>
            <Marked text={proof.googleRating} /> {proof.ratingLabel} · <Marked text={proof.eventsCount} /> {proof.eventsLabel}
          </p>
        </div>

        <nav aria-label={ui.footer.navTitle}>
          <h2 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent-soft">{ui.footer.navTitle}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {[...nav, navCta].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-cream/80 transition-colors hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent-soft">{ui.footer.contactTitle}</h2>
          {/* NAP: mesmo nome, endereço e telefone do Perfil da Empresa no Google */}
          <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-cream/80">
            <p>
              <Marked text={address.street} />, <Marked text={address.neighborhood} />
              <br />
              <Marked text={address.city} /> – <Marked text={address.state} />, <Marked text={address.postalCode} />
            </p>
            <p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cream">
                <Marked text={business.phoneDisplay} />
                <span className="sr-only"> {ui.opensWhatsapp}</span>
              </a>
            </p>
            <p>
              {isFilled(business.email) ? (
                <a href={`mailto:${business.email}`} className="transition-colors hover:text-cream">
                  {business.email}
                </a>
              ) : (
                <Marked text={business.email} />
              )}
            </p>
            <p>{business.openingHoursText}</p>
            <p className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="border-b border-cream/40 pb-0.5 hover:border-cream">
                {ui.footer.directions}
                <span className="sr-only"> {ui.opensNewTab}</span>
              </a>
              {isFilled(business.instagramUrl) && (
                <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="border-b border-cream/40 pb-0.5 hover:border-cream">
                  {business.instagramLabel}
                  <span className="sr-only"> {ui.opensNewTab}</span>
                </a>
              )}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 pb-24 text-xs text-cream/65 md:flex-row md:items-center md:justify-between md:px-8 md:pb-6">
          <p>
            © {business.name}. {ui.footer.rights}
          </p>
          <p>
            {ui.footer.creditPrefix}{" "}
            <a
              href={ui.footer.creditUrl}
              target="_blank"
              rel="noopener"
              className="font-semibold text-cream/90 underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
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
