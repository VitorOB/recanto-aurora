// Gera um HTML completo para cada página (texto, <head> e JSON-LD já no arquivo),
// além do sitemap.xml e do robots.txt. Roda no fim do `npm run build`.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const serverEntry = resolve(root, "dist-ssr/entry-server.js");

const { render, headTags, jsonLd, routes, notFoundRoute, site } = await import(pathToFileURL(serverEntry).href);
const template = await readFile(resolve(dist, "index.html"), "utf8");

for (const marker of ['<div id="root"><!--app-html-->', "<!--head-->", "<!--json-ld-->"]) {
  if (!template.includes(marker)) throw new Error(`Marcador ${marker} não encontrado em dist/index.html`);
}

const problems = [];

function build(route, url) {
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace("<!--head-->", headTags(route))
    .replace("<!--json-ld-->", jsonLd(route))
    .replace('<div id="root"><!--app-html-->', `<div id="root" data-route="${route.path}">${render(url)}`);

  // Conferências de SEO: um H1 por página e nenhum noindex esquecido.
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) problems.push(`${url}: ${h1s} <h1> (esperado 1)`);
  if (route.index && /noindex/i.test(html)) problems.push(`${url}: contém noindex`);
  const imgsWithoutAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) ?? []).length;
  if (imgsWithoutAlt) problems.push(`${url}: ${imgsWithoutAlt} imagem(ns) sem alt`);
  return html;
}

// "/" → index.html; "/galeria" → galeria.html (servido como /galeria pela Vercel, com cleanUrls)
for (const route of routes) {
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  await writeFile(resolve(dist, file), build(route, route.path));
}
await writeFile(resolve(dist, "404.html"), build(notFoundRoute, "/404"));

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((route) => route.index)
  .map((route) => `  <url><loc>${site.url}${route.path}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(resolve(dist, "sitemap.xml"), sitemap);

// robots.txt: libera tudo para buscadores e robôs de IA, e aponta o sitemap.
const bots = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
];
const robots = `# Buscadores e assistentes de IA podem ler todo o site.
User-agent: *
Allow: /

${bots.map((bot) => `User-agent: ${bot}\nAllow: /`).join("\n\n")}

Sitemap: ${site.url}/sitemap.xml
`;
await writeFile(resolve(dist, "robots.txt"), robots);

await rm(resolve(root, "dist-ssr"), { recursive: true, force: true });

if (problems.length) {
  console.error("✗ Problemas de SEO encontrados:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`✓ ${routes.length} páginas + 404 pré-renderizadas, sitemap.xml e robots.txt gerados`);
