import { useEffect, useRef } from "react";
import { Outlet, Route, Routes, useLocation } from "react-router";
import { ui } from "./content/siteConfig";
import { applyHead, findRoute } from "./lib/seo";
import { useReveal } from "./hooks/useReveal";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import Home from "./pages/Home";
import Espaco from "./pages/Espaco";
import Galeria from "./pages/Galeria";
import Casamentos from "./pages/Casamentos";
import Eventos from "./pages/Eventos";
import ConsultarData from "./pages/ConsultarData";
import NotFound from "./pages/NotFound";

function Layout() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  useReveal(pathname);

  // Ao trocar de página: título/descrição/canonical/JSON-LD, rolagem e foco.
  useEffect(() => {
    applyHead(findRoute(pathname));
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    // Leitores de tela começam a nova página pelo conteúdo principal.
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-3 z-[70] -translate-y-24 bg-forest px-4 py-3 text-sm font-medium text-porcelain transition-transform focus:translate-y-0"
      >
        {ui.skipToContent}
      </a>
      <Header />
      <main id="conteudo" ref={mainRef} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="o-espaco" element={<Espaco />} />
        <Route path="galeria" element={<Galeria />} />
        <Route path="casamentos" element={<Casamentos />} />
        <Route path="eventos" element={<Eventos />} />
        <Route path="consultar-data" element={<ConsultarData />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
