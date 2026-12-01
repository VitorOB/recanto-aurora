import {
  amenities,
  business,
  eventTypes,
  facts,
  faqs,
  nav,
  navCta,
  pages,
  photos,
  site,
  ui,
  type FaqItem,
  type PageHero,
  type PageSeo,
} from "../content/siteConfig";
import { imageSrcSet, imageUrl, ogImageUrl, sizes } from "./images";
import { isFilled } from "./text";

/* ───────────── Rotas ───────────── */

export interface RouteInfo {
  path: string;
  seo: PageSeo;
  hero: PageHero;
  faq?: FaqItem[];
  /** Serviços descritos na página (schema.org Service) */
  services?: { name: string; description: string }[];
  /** Indexável? Só a página 404 fica fora do Google. */
  index: boolean;
}

const label = (to: string) => [...nav, navCta].find((item) => item.to === to)?.label ?? "";

export const routes: RouteInfo[] = [
  { path: "/", seo: pages.home.seo, hero: pages.home.hero, faq: faqs.home, index: true },
  { path: "/o-espaco", seo: pages.espaco.seo, hero: pages.espaco.hero, faq: faqs.espaco, index: true },
  { path: "/galeria", seo: pages.galeria.seo, hero: pages.galeria.hero, index: true },
  {
    path: "/casamentos",
    seo: pages.casamentos.seo,
    hero: pages.casamentos.hero,
    faq: faqs.casamentos,
    services: [{ name: pages.casamentos.hero.title, description: pages.casamentos.seo.description }],
    index: true,
  },
  {
    path: "/eventos",
    seo: pages.eventos.seo,
    hero: pages.eventos.hero,
    faq: faqs.eventos,
    services: pages.eventos.blocks.map((block) => ({ name: block.title, description: block.text })),
    index: true,
  },
  { path: "/consultar-data", seo: pages.consultarData.seo, hero: pages.consultarData.hero, index: true },
];

export const notFoundRoute: RouteInfo = {
  path: "/404",
  seo: pages.notFound.seo,
  hero: pages.notFound.hero,
  index: false,
};

export function findRoute(pathname: string): RouteInfo {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((route) => route.path === clean) ?? notFoundRoute;
}

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

/* ───────────── JSON-LD ───────────── */

const venueId = `${site.url}/#espaco`;
const websiteId = `${site.url}/#site`;

const dayMap: Record<string, string> = {
  Monday: "Monday", Tuesday: "Tuesday", Wednesday: "Wednesday", Thursday: "Thursday",
  Friday: "Friday", Saturday: "Saturday", Sunday: "Sunday",
};

function venueNode(): Record<string, unknown> {
  const { address } = business;
  const postal: Record<string, string> = { "@type": "PostalAddress", addressCountry: address.country };
  if (isFilled(address.street)) postal.streetAddress = address.street;
  if (isFilled(address.city)) postal.addressLocality = address.city;
  if (isFilled(address.state)) postal.addressRegion = address.state;
  if (isFilled(address.postalCode)) postal.postalCode = address.postalCode;

  const node: Record<string, unknown> = {
    // EventVenue sozinho não é um tipo de negócio para o Google; os dois tipos juntos são.
    "@type": ["EventVenue", "LocalBusiness"],
    "@id": venueId,
    name: business.name,
    description: business.shortDescription,
    url: absoluteUrl("/"),
    image: photos.slice(0, 4).map((photo) => ogImageUrl(photo.src)),
    address: postal,
    openingHoursSpecification: business.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days.map((day) => `https://schema.org/${dayMap[day]}`),
      opens: slot.opens,
      closes: slot.closes,
    })),
    amenityFeature: amenities.map((item) => ({
      "@type": "LocationFeatureSpecification",
      name: item.label,
      value: true,
    })),
    hasMap: business.mapsUrl,
  };

  const digits = business.whatsapp.replace(/\D/g, "");
  if (isFilled(business.phoneDisplay)) node.telephone = business.phoneDisplay;
  else if (digits) node.telephone = `+${digits}`;
  if (isFilled(business.email)) node.email = business.email;
  if (isFilled(business.priceRange)) node.priceRange = business.priceRange;
  if (isFilled(business.geo.latitude) && isFilled(business.geo.longitude)) {
    node.geo = { "@type": "GeoCoordinates", latitude: business.geo.latitude, longitude: business.geo.longitude };
  }
  const capacity = Number(facts.maxGuests);
  if (Number.isFinite(capacity) && capacity > 0) node.maximumAttendeeCapacity = capacity;
  const sameAs = business.sameAs.filter(isFilled);
  if (sameAs.length) node.sameAs = sameAs;

  return node;
}

function breadcrumbNode(route: RouteInfo): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.homeCrumb, item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: label(route.path) || route.hero.eyebrow, item: absoluteUrl(route.path) },
    ],
  };
}

function faqNode(items: FaqItem[], url: string): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

function serviceNodes(route: RouteInfo, url: string): Record<string, unknown>[] {
  return (route.services ?? []).map((service, i) => {
    const node: Record<string, unknown> = {
      "@type": "Service",
      "@id": `${url}#servico-${i + 1}`,
      name: service.name,
      description: service.description,
      serviceType: "Locação de espaço para eventos",
      provider: { "@id": venueId },
      url,
    };
    if (isFilled(business.address.city)) node.areaServed = { "@type": "City", name: business.address.city };
    return node;
  });
}

export function jsonLd(route: RouteInfo): string {
  const url = absoluteUrl(route.path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: absoluteUrl("/"),
      name: business.name,
      inLanguage: site.lang,
      publisher: { "@id": venueId },
    },
    venueNode(),
    {
      "@type": "WebPage",
      "@id": `${url}#pagina`,
      url,
      name: route.seo.title,
      description: route.seo.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": venueId },
      inLanguage: site.lang,
    },
  ];
  // Trilha só nas páginas internas indexáveis (a 404 fica sem).
  if (route.path !== "/" && route.index) graph.push(breadcrumbNode(route));
  graph.push(...serviceNodes(route, url));
  if (route.faq?.length) graph.push(faqNode(route.faq, url));

  // "<" escapado: nada no conteúdo consegue fechar a tag <script>.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

/* ───────────── <head> ───────────── */

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export interface HeadData {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogImage: string;
  ogImageAlt: string;
}

export function headData(route: RouteInfo): HeadData {
  return {
    title: route.seo.title,
    description: route.seo.description,
    canonical: absoluteUrl(route.path),
    robots: route.index ? "index, follow, max-image-preview:large" : "noindex, follow",
    ogImage: ogImageUrl(route.seo.ogImage),
    ogImageAlt: route.seo.ogImageAlt,
  };
}

/** Tags do <head> em HTML, usadas na pré-renderização. */
export function headTags(route: RouteInfo): string {
  const data = headData(route);
  const heroSrc = route.hero.image;
  const tags = [
    `<title>${escapeHtml(data.title)}</title>`,
    `<meta name="description" content="${escapeHtml(data.description)}" />`,
    `<meta name="robots" content="${data.robots}" />`,
    route.index ? `<link rel="canonical" href="${data.canonical}" />` : "",
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:site_name" content="${escapeHtml(business.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(data.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(data.description)}" />`,
    `<meta property="og:url" content="${data.canonical}" />`,
    `<meta property="og:image" content="${escapeHtml(data.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(data.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    // A foto do topo é o maior elemento da tela: começa a baixar antes do CSS e do JS.
    `<link rel="preload" as="image" type="image/webp" href="${escapeHtml(imageUrl(heroSrc, 1280))}" imagesrcset="${escapeHtml(imageSrcSet(heroSrc, sizes.hero) ?? "")}" imagesizes="100vw" fetchpriority="high" />`,
  ];
  return tags.filter(Boolean).join("\n    ");
}

/** Atualiza o <head> ao navegar entre páginas no navegador. */
export function applyHead(route: RouteInfo): void {
  const data = headData(route);
  document.title = data.title;

  const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };
  setMeta('meta[name="description"]', "name", "description", data.description);
  setMeta('meta[name="robots"]', "name", "robots", data.robots);
  setMeta('meta[property="og:title"]', "property", "og:title", data.title);
  setMeta('meta[property="og:description"]', "property", "og:description", data.description);
  setMeta('meta[property="og:url"]', "property", "og:url", data.canonical);
  setMeta('meta[property="og:image"]', "property", "og:image", data.ogImage);
  setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", data.ogImageAlt);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (route.index) {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = data.canonical;
  } else {
    canonical?.remove();
  }

  const ld = document.getElementById("json-ld");
  if (ld) ld.textContent = jsonLd(route);
}

/** Tipos de evento por id, usados pelo formulário e pelas páginas. */
export const eventTypeById = (id: string) => eventTypes.find((type) => type.id === id);
