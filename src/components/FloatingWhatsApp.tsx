import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Botão fixo do WhatsApp, em todas as páginas. Abre a conversa direto.
 * Na página inicial, o topo já tem o botão grande do WhatsApp: o flutuante
 * só aparece depois que o topo sai da tela, para não cobrir o botão principal.
 */
export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const [overHero, setOverHero] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      setOverHero(false);
      return;
    }
    const onScroll = () => setOverHero(window.scrollY < window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ui.whatsappFloating} ${ui.opensWhatsapp}`}
      tabIndex={overHero ? -1 : undefined}
      aria-hidden={overHero || undefined}
      className={`safe-bottom fixed right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest text-porcelain shadow-[0_12px_28px_-12px_rgb(20_43_34/0.55)] ring-1 ring-champagne/40 transition-[opacity,transform,background-color] duration-300 ease-out hover:bg-forest-deep active:scale-[0.96] sm:right-6 lg:right-8 ${
        overHero ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
