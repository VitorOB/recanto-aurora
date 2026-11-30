import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { findRoute } from "./lib/seo";
import "./index.css";

declare global {
  interface Window {
    __appReady?: boolean;
  }
}

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// No build, cada página já vem pronta em HTML e o React só "assume" (hidratação).
// Se o HTML recebido for de outra rota (ou no `npm run dev`, com a raiz vazia),
// o React monta do zero.
const expected = findRoute(window.location.pathname).path;
if (container.firstElementChild && container.dataset.route === expected) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}

// Avisa o index.html que o app iniciou (senão ele mostra tudo sem animação).
window.__appReady = true;
