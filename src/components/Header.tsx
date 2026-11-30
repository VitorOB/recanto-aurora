import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { business, nav, navCta, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { btn } from "./buttons";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Fundo sólido depois de rolar um pouco.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu ao trocar de página.
  useEffect(() => setOpen(false), [pathname]);

  // Menu aberto: trava a rolagem, prende o foco no painel e fecha com Esc.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const toggle = toggleRef.current;
    root.style.overflow = "hidden";
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusables = Array.from(panel.querySelectorAll<HTMLElement>("a, button"));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      if (toggle && toggle.offsetParent !== null) toggle.focus({ preventScroll: true });
    };
  }, [open]);

  const solid = scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-cream/95 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-transparent text-cream"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <Link to="/" className="font-serif text-[1.4rem] leading-none tracking-tight md:text-[1.6rem]">
          {business.name}
        </Link>

        <nav aria-label={ui.navLabel} className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative py-2 text-[0.82rem] font-medium tracking-wide transition-opacity hover:opacity-70 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 ${
                      isActive ? "after:scale-x-100" : "after:scale-x-0"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to={navCta.to} className={solid ? btn.primary : btn.outlineLight}>
            {navCta.label}
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={ui.menuOpen}
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      {open && (
        <div
          id="menu-celular"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={ui.navLabel}
          className="fixed inset-0 z-50 flex flex-col bg-cream text-ink lg:hidden"
        >
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-serif text-[1.4rem] leading-none tracking-tight">{business.name}</span>
            <button
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center"
              aria-label={ui.menuClose}
              onClick={() => setOpen(false)}
            >
              <X aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label={ui.navLabel} className="flex flex-1 flex-col justify-between overflow-y-auto px-5 pb-8 pt-4">
            <ul className="divide-y divide-line border-y border-line">
              {[...nav, navCta].map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center py-4 font-serif text-[1.5rem] leading-tight ${isActive ? "text-accent" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-8 w-full`}>
              <WhatsAppIcon />
              {ui.whatsappFloating}
              <span className="sr-only"> {ui.opensWhatsapp}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
