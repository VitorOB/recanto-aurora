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

  // O menu muda ao rolar: fundo sólido, mais baixo.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,color,box-shadow] duration-500 ease-out ${
        solid
          ? "bg-porcelain/92 text-ink shadow-[0_1px_0_rgb(31_38_34/0.08)] backdrop-blur-md"
          : "bg-[linear-gradient(180deg,rgb(20_43_34/0.7)_0%,rgb(20_43_34/0.35)_65%,transparent_100%)] text-porcelain"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[88rem] items-center justify-between px-5 transition-[height] duration-500 ease-out sm:px-8 lg:px-14 ${
          solid ? "h-16 lg:h-[4.5rem]" : "h-20 lg:h-24"
        }`}
      >
        <Link to="/" className="font-serif text-[1.45rem] leading-none tracking-[-0.01em] lg:text-[1.7rem]">
          {business.name}
        </Link>

        <nav aria-label={ui.navLabel} className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative py-2 text-[0.95rem] transition-opacity hover:opacity-70 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out ${
                      isActive ? "after:scale-x-100" : "after:scale-x-0"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to={navCta.to} className={`${solid ? btn.primary : btn.outlineLight} !min-h-11 !px-6`}>
            {navCta.label}
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={ui.menuOpen}
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      {open && (
        <div
          id="menu-celular"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={ui.navLabel}
          className="on-dark fixed inset-0 z-50 flex flex-col bg-forest pt-[env(safe-area-inset-top)] text-porcelain motion-safe:animate-[menu-in_0.55s_var(--ease-in-out)_both] lg:hidden"
        >
          <div className="flex h-20 items-center justify-between px-5 sm:px-8">
            <span className="font-serif text-[1.45rem] leading-none">{business.name}</span>
            <button
              type="button"
              className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center"
              aria-label={ui.menuClose}
              onClick={() => setOpen(false)}
            >
              <X aria-hidden="true" className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </div>
          <nav aria-label={ui.navLabel} className="flex flex-1 flex-col justify-between overflow-y-auto overscroll-contain px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 sm:px-8">
            <ul>
              {[...nav, navCta].map((item) => (
                <li key={item.to} className="border-b border-porcelain/12">
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-4 font-serif text-[2.1rem] leading-tight ${isActive ? "italic text-champagne" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.champagne} mt-10 w-full`}>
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
