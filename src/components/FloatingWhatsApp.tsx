import { ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Botão fixo do WhatsApp, em todas as páginas. Abre a conversa direto. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ui.whatsappFloating} ${ui.opensWhatsapp}`}
      className="safe-bottom fixed right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-cream shadow-[0_10px_30px_-10px_rgb(43_38_33/0.6)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-accent-deep md:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
