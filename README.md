# Recanto Aurora · site modelo para espaço de eventos

Site demonstrativo de um espaço de eventos fictício (casamentos, aniversários, formaturas e corporativos).
Foi feito para virar o site de um cliente real trocando um único arquivo.

React + TypeScript + Vite + Tailwind CSS + React Router. Cada página sai pronta em HTML no build (texto, título, descrição e dados estruturados já no arquivo).

## Rodar

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera a pasta dist/ e confere o SEO
npm run preview   # abre o build
```

O `npm run build` para com erro se alguma página tiver mais de um H1, imagem sem `alt` ou `noindex` esquecido.

## Trocar o conteúdo

**Tudo fica em `src/content/siteConfig.ts`.** Nenhum componente tem texto fixo.

- **Marcadores** como `[nota no Google]`, `[cidade]` e `[nº de vagas]` aparecem destacados no site até serem preenchidos. Procure por `[` no arquivo e substitua pelos dados reais.
- **Depoimentos:** os de exemplo têm `illustrative: true`, o que mostra a etiqueta "Depoimento ilustrativo". Troque por depoimentos reais (com autorização) e mude para `false`.
- **Endereço do site:** `site.url` (usado no canonical, no sitemap e no Open Graph).

## Trocar o WhatsApp

Em `business.whatsapp`, coloque só números, com DDI e DDD: `"5531999999999"`.
Vazio, os botões abrem o WhatsApp para a pessoa escolher o contato. As mensagens prontas ficam em `whatsappMessages`.

## Trocar as fotos

Cada foto da lista `photos` tem `src`, `width`, `height`, `alt`, `caption` e `category` (`cerimonia`, `recepcao`, `decoracao` ou `espaco`).

- **Fotos do cliente:** converta para **WebP** (ex.: [squoosh.app](https://squoosh.app), lado maior com cerca de 2000 px), salve em `public/fotos/` e use `src: "/fotos/jardim.webp"`.
- `width` e `height` só precisam ter a proporção certa (ex.: 1500 e 1000 para uma foto deitada). Isso evita que a grade "pule" ao carregar.
- Escreva o `alt` descrevendo o que aparece na foto.
- As fotos do Unsplash recebem tamanho e formato WebP automaticamente pela URL.

## Cores e fontes

Em `src/index.css`, no bloco `@theme`: `--color-porcelain` (fundo), `--color-linen` (fundo alternativo), `--color-forest` (seções escuras e botões), `--color-champagne` e `--color-gold` (acentos). Há uma alternativa vinho comentada.
Fontes: Bodoni Moda (títulos) e Jost (texto).

Para usar um vídeo no topo da página inicial, coloque o arquivo `.mp4` (curto, sem som) em `public/` e preencha `pages.home.hero.video` no `siteConfig.ts`. A foto vira a capa do vídeo.

## Antes de entregar a um cliente real (SEO local)

1. Copie **nome, endereço e telefone exatamente** como estão no Perfil da Empresa no Google (`business`).
2. Preencha `geo`, `mapsUrl`, `googleReviewsUrl`, `priceRange` e `sameAs` (Instagram, Facebook, link do Google Maps).
3. Troque `site.url` pelo domínio final.
4. Depois de publicar, envie `https://dominio/sitemap.xml` no Google Search Console.

Campos com colchetes ou vazios ficam **fora** dos dados estruturados, para o Google não receber dados falsos.

## Publicar na Vercel

Importe o repositório na Vercel (o Vite é detectado sozinho). O `vercel.json` já cuida de:

- endereços sem `.html` (`/galeria`);
- redirecionamento 301 de `www.` para o domínio sem `www`, de endereços com barra no fim e de endereços antigos comuns (`/contato` → `/consultar-data`);
- página 404 própria (fora do Google).

O `robots.txt` (que libera buscadores e robôs de IA) e o `sitemap.xml` são gerados no build.

## Créditos

Fotos do [Unsplash](https://unsplash.com), de uso gratuito. Site desenvolvido por [Vitor Otávio](https://portfolio.vitorotavio.workers.dev).
