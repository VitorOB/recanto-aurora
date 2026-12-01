# Recanto Aurora: estratégia, copy e wireframe

> Parte 1 do projeto. Nenhum código foi escrito. Este documento aguarda aprovação antes da construção (Parte 2).
>
> **Convenção:** tudo entre colchetes, como `[cidade]`, `[nota no Google]` ou `[nº de eventos realizados]`, é um **marcador** que vai para o `src/content/siteConfig.ts` e aparece visível no demo até ser preenchido com os dados do cliente real. Nenhum número foi inventado.

---

## 1. Análise do nicho

### 1.1 Quem é o cliente ideal e quem decide

| Público | Quem pesquisa | Quem decide de fato | O que procura primeiro |
|---|---|---|---|
| **Casamento** | Na maioria das vezes, a noiva ou o casal | O casal, com forte influência de quem paga (muitas vezes os pais). A visita presencial costuma ser decisiva | Fotos, capacidade, se cabe a cerimônia no local, plano B para chuva, faixa de preço |
| **Aniversário (15 anos, 50 anos, bodas)** | Mãe/pai ou o próprio aniversariante adulto | Quem paga | Capacidade, preço, se dá para trazer o próprio buffet/decoração, horário |
| **Formatura** | Comissão de formatura | A comissão em votação, ou a empresa de formatura contratada pela turma | Capacidade alta, pista, som, estacionamento, horário de término |
| **Corporativo** | Assistente, RH ou marketing | Gestor da área ou compras, que pede proposta formal | Localização, estacionamento, estrutura (projetor, Wi-Fi, som), nota fiscal, agilidade de resposta |

**Conclusão:** o site fala principalmente com **casais** (o público que mais compara fotos e mais pesquisa), mas não pode deixar os outros três sem caminho. Por isso, casamentos têm página própria e os demais eventos dividem uma página com blocos separados.

### 1.2 O que pesa na escolha

1. **Fotos reais**: a primeira triagem é visual. Se as fotos não convencem, a pessoa nem lê o resto.
2. **Capacidade por formato**: 150 pessoas em jantar não é o mesmo que 150 em coquetel. Na pesquisa, um dos espaços informa 150 em jantar e 180 em plateia; a maioria dá um número só.
3. **Localização e acesso**: distância da cidade, estrada asfaltada, estacionamento, hospedagem para convidados de fora.
4. **O que está incluso**: mobiliário, louça, cozinha, gerador, limpeza, segurança, área de noivos, horas de evento.
5. **Flexibilidade com fornecedores**: se é obrigatório usar o buffet da casa ou se dá para trazer o próprio. Muitos espaços exigem fornecedores próprios, e isso muda o orçamento inteiro.
6. **Faixa de preço**: nos portais, chácaras anunciam faixas de aluguel, de cerca de R$ 1.500 a R$ 6.000 só pelo espaço (valores dos próprios anúncios). Muitos sites próprios escondem o preço por completo.
7. **Plano B**: cerimônia ao ar livre sem área coberta é risco que os guias de casamento mandam perguntar explicitamente.

### 1.3 Os medos antes de contratar

| Medo | Como o site responde (sem prometer nada) |
|---|---|
| O espaço ser diferente das fotos | Galeria organizada por ambiente, legendas dizendo qual ambiente é qual, convite para **visita presencial** |
| Custos escondidos | Bloco "**O que está incluso / O que é à parte**", lado a lado. Hora extra, limpeza, taxa de fornecedor externo e ECAD aparecem como itens a confirmar |
| Não caber os convidados | Capacidade **por ambiente e por formato** (jantar, coquetel, auditório) |
| Chuva sem plano B | Seção explícita "Se chover" mostrando a área coberta |
| Falta de estacionamento | Número de vagas `[nº de vagas]` e se há manobrista, na seção de estrutura e na FAQ |
| Som, horário, vizinhança | Horário de término `[horário limite]` e regras de som ditos com clareza na FAQ. Dizer o limite antes evita frustração depois |
| Perder a data | Formulário "Consultar data" que já manda a data pelo WhatsApp e texto honesto: "datas são confirmadas por ordem de reserva" |

---

## 2. Como as pessoas procuram e como os concorrentes se apresentam

**Sobre a pesquisa:** fiz buscas na web (dez./2026). As buscas retornam majoritariamente **páginas de portais** (Casamentos.com.br) e não sites próprios de espaços; isso já é um achado: no topo do Google, o espaço compete com o próprio anúncio num portal. O que digo sobre a ordem exata dos resultados e o volume de cada termo é **suposição baseada em conhecimento do mercado**, não dado de ferramenta de palavras-chave.

### 2.1 Buscas no Google (curtas, por categoria + local)

- espaço para casamento em [cidade]
- chácara para eventos [cidade] / chácara para casamento perto de mim
- salão de festas para 150 pessoas [cidade]
- espaço para casamento ao ar livre [cidade]
- espaço para festa de 15 anos [cidade]
- espaço para formatura [cidade]
- espaço para evento corporativo [cidade] / local para confraternização de empresa
- quanto custa alugar espaço para casamento (busca de pesquisa de preço)

**Padrão:** tipo de lugar + tipo de evento + cidade, às vezes + número de convidados. A cidade é quase sempre explícita ou implícita ("perto de mim"), por isso o SEO local (Perfil da Empresa no Google, endereço igual em todo lugar) pesa mais do que o próprio site.

### 2.2 Perguntas a um assistente (ChatGPT, Gemini, Claude)

Mais longas e com restrições combinadas, por exemplo:

- "Quais espaços para casamento em [cidade] comportam 150 convidados e têm cerimônia ao ar livre com área coberta caso chova?"
- "Preciso de uma chácara perto de [cidade] para festa de 15 anos com uns 120 convidados, onde eu possa levar meu próprio buffet."
- "Qual um bom local em [cidade] para confraternização de fim de ano para 80 funcionários, com estacionamento?"
- "Quanto custa em média alugar um espaço de casamento para 200 pessoas em [região]?"

**Implicação:** assistentes respondem melhor quando o site traz **fatos explícitos e legíveis em texto**: capacidade por formato, se aceita fornecedor externo, se tem área coberta, vagas, horário. Por isso esses dados ficam em texto real (não dentro de imagem), na FAQ e nos dados estruturados.

### 2.3 Como os primeiros resultados se apresentam

Observado nos anúncios e páginas encontrados:

- **Título:** nome do espaço + "Casamentos e Eventos" + cidade. Pouca diferenciação.
- **O que mostram primeiro:** uma foto aérea ou do salão decorado, e uma lista genérica ("jardins, capela, pista de dança, estacionamento").
- **Capacidade:** um número único ou faixa ("80 a 250 convidados"), raramente separado por formato.
- **Preço:** nos portais aparece uma faixa; nos sites próprios quase nunca.
- **Contato:** "Solicite um orçamento", formulário longo ou WhatsApp solto; vários convidam para "agendar uma visita sem compromisso".
- **O que deixam de fora:** plano B para chuva, horário limite e regras de som, o que **não** está incluso, se aceita fornecedor externo, vagas de estacionamento, acessibilidade. Exatamente os medos da seção 1.3.

### 2.4 Onde o Recanto Aurora se destaca

1. **Galeria por ambiente** com filtros e legendas, em vez de um carrossel solto.
2. **Capacidade por formato** (jantar, coquetel, auditório) em uma tabela simples.
3. **"Incluso x À parte"** visível na home: transparência como diferencial.
4. **"Se chover"** com foto da área coberta.
5. **Consultar data em 4 campos** que vira uma mensagem pronta no WhatsApp: menos atrito que o formulário longo da concorrência.
6. **FAQ com as respostas que os outros evitam**: horário, som, estacionamento, fornecedores.
7. **Fatos legíveis para Google e assistentes de IA**: texto pré-renderizado e dados estruturados.

---

## 3. Posicionamento e mapa do site

### 3.1 Posicionamento em uma frase

> **Um espaço para casamentos e celebrações em [cidade] que mostra tudo antes da visita: os ambientes reais, quantas pessoas cabem em cada um e o que está incluso.**

Versão curta para o hero: *"Seu evento, do jeito que você viu nas fotos."*

### 3.2 Mapa do site

Mantive a sugestão com um ajuste: **"Consultar data" e "Contato" viram uma página só**. A pessoa que quer contato quase sempre quer saber da data; duas páginas dividiriam a intenção e criariam um passo a mais.

| Página | URL | Palavra-chave principal | Papel |
|---|---|---|---|
| Início | `/` | espaço para eventos em [cidade] | Resumo de tudo, prova, galeria curta, CTA |
| O espaço | `/o-espaco` | espaço com estrutura para eventos em [cidade] | Ambientes, capacidade por formato, incluso x à parte, plano B, estacionamento |
| Galeria | `/galeria` | fotos do espaço de eventos [nome] | Galeria completa com filtros e lightbox |
| Casamentos | `/casamentos` | espaço para casamento em [cidade] | Cerimônia + recepção no mesmo lugar, roteiro do dia, FAQ de noivos |
| Outros eventos | `/eventos` | espaço para festas e eventos corporativos em [cidade] | Blocos: aniversários, formaturas, corporativos |
| Consultar data | `/consultar-data` | consultar data espaço de eventos [cidade] | Formulário, endereço, mapa, horário de atendimento |

Sem blog, como pedido. A FAQ aparece em trechos na home e completa em cada página temática (perguntas diferentes por página, para não duplicar conteúdo).

---

## 4. Copy da página inicial

Linguagem simples, sem promessa de resultado. Marcadores entre colchetes ficam no `siteConfig.ts`.

### 4.1 Menu fixo
**Recanto Aurora** · O espaço · Galeria · Casamentos · Eventos · **[Consultar data]** (botão)

### 4.2 Hero
- **Sobretítulo:** Espaço para eventos em [cidade]
- **Título (H1):** Casamentos e celebrações em um espaço que você pode conhecer antes de visitar
- **Subtítulo:** Jardim para cerimônia, salão para recepção e área coberta para dias de chuva. Até [capacidade máxima] convidados.
- **Botão principal:** Consultar data no WhatsApp
- **Link secundário:** Ver fotos do espaço ↓
- **Prova (logo abaixo dos botões):** ★ [nota no Google] no Google · [nº de avaliações] avaliações · [nº de eventos realizados] eventos realizados

### 4.3 Faixa de fatos rápidos (4 itens)
- Até [capacidade máxima] convidados
- [área total] m² · [nº de ambientes] ambientes
- [nº de vagas] vagas de estacionamento
- Área coberta para plano B

### 4.4 Galeria curta
- **Título (H2):** Veja o espaço como ele é
- **Texto:** Fotos de eventos reais, organizadas por ambiente.
- 6 fotos em masonry → **Botão:** Ver galeria completa ([nº de fotos] fotos)

### 4.5 Ambientes
- **Título:** Três ambientes, um só endereço
- Cards: **Jardim** (cerimônia ao ar livre, até [x] pessoas) · **Salão** (recepção e pista, até [x] em jantar) · **Varanda coberta** (coquetel e plano B, até [x])
- **Link:** Conhecer a estrutura completa →

### 4.6 Tipos de evento
- **Título:** Para que tipo de celebração?
- Casamentos · Aniversários e 15 anos · Formaturas · Eventos corporativos (cada um com uma linha e link)

### 4.7 Incluso x À parte
- **Título:** O que está incluso, sem letras miúdas
- **Incluso na locação:** [lista do siteConfig: mobiliário, cozinha de apoio, gerador, sala de noivos, limpeza pós-evento, segurança…]
- **À parte ou a combinar:** [lista: buffet, decoração, som e iluminação, hora extra, taxa para fornecedor externo…]
- **Nota:** Os itens mudam conforme o pacote. A lista completa vai junto com a proposta.

### 4.8 Se chover
- **Título:** E se chover?
- **Texto:** A cerimônia pode ser transferida para a varanda coberta, com a mesma montagem. A decisão é tomada com você até [prazo] antes do evento.

### 4.9 Depoimentos
- **Título:** Quem já celebrou aqui
- 3 depoimentos com a etiqueta visível **"Depoimento ilustrativo"** (no siteConfig há um campo `ilustrativo: true` que mostra a etiqueta; o cliente real troca por depoimentos verdadeiros e desliga).
- **Link:** Ver avaliações no Google →

### 4.10 Como funciona (3 passos)
1. **Consulte a data**: mande data, tipo de evento e número de convidados pelo WhatsApp.
2. **Visite o espaço**: agende uma visita para ver os ambientes pessoalmente.
3. **Reserve**: com a proposta aprovada, a data fica reservada para você.

### 4.11 Perguntas frequentes (5 na home)
- Posso levar meu próprio buffet e decoração?
- Qual o horário limite do evento?
- Tem estacionamento?
- O que acontece se chover?
- Como reservo minha data?

(Respostas no siteConfig, com marcadores onde houver número.)

### 4.12 Chamada final
- **Título:** Sua data ainda está livre?
- **Texto:** As datas são reservadas por ordem de confirmação. Pergunte agora, a resposta vem pelo WhatsApp.
- Formulário curto (data, tipo, convidados, nome) → **Botão:** Consultar pelo WhatsApp

### 4.13 Rodapé
Nome · endereço completo · telefone · horário de atendimento · link "Como chegar" · Instagram · navegação · "Site desenvolvido por Vitor Otávio" → https://portfolio.vitorotavio.workers.dev

### 4.14 Botão flutuante
Ícone do WhatsApp fixo no canto inferior direito, com rótulo acessível "Conversar no WhatsApp".

---

## 5. Wireframe da página inicial (celular, 375px)

Altura útil sem rolar ≈ 667px (iPhone SE/8) e ≈ 740px em aparelhos maiores. A primeira dobra mostra: **o que é, onde fica, prova e o botão do WhatsApp**.

```
┌─────────────────────────────────────┐ 0
│ Recanto Aurora              [ ☰ ]   │ menu fixo, 56px
├─────────────────────────────────────┤ (transparente sobre a foto,
│░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│  fundo sólido ao rolar)
│░░░░░░ FOTO HERO (jardim ao ░░░░░░░░░│
│░░░░░░ entardecer, véu escuro) ░░░░░░│
│                                     │
│  ESPAÇO PARA EVENTOS EM [CIDADE]    │ sobretítulo, caixa alta, pequeno
│                                     │
│  Casamentos e celebrações           │ H1 serifada, ~34px
│  em um espaço que você pode         │
│  conhecer antes de visitar          │
│                                     │
│  Jardim, salão e área coberta.      │ subtítulo, 16px
│  Até [capacidade] convidados.       │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │  ◉ Consultar data no WhatsApp   │ │ botão principal, 52px, largura total
│ └─────────────────────────────────┘ │
│        Ver fotos do espaço ↓        │ link secundário
│                                     │
│ ★ [nota] · [nº aval.] avaliações    │ prova
│ [nº de eventos] eventos realizados  │
└─────────────────────────────────────┘ ~667px  ← FIM DA PRIMEIRA DOBRA
│                                (◉)  │ botão flutuante WhatsApp (aparece
│                                     │  depois que o hero sai da tela)
├─────────────────────────────────────┤
│  ┌──────────────┬──────────────┐    │ FATOS RÁPIDOS (grade 2x2)
│  │ Até [x]      │ [x] m²       │    │
│  │ convidados   │ [x] ambientes│    │
│  ├──────────────┼──────────────┤    │
│  │ [x] vagas    │ Área coberta │    │
│  │              │ plano B      │    │
│  └──────────────┴──────────────┘    │
├─────────────────────────────────────┤
│  Veja o espaço como ele é           │ H2 serifada
│  Fotos de eventos reais...          │
│  ┌────────┐ ┌────────┐              │ GALERIA CURTA
│  │        │ │        │              │ masonry 2 colunas, 6 fotos
│  │        │ └────────┘              │ toque → lightbox
│  └────────┘ ┌────────┐              │
│  ┌────────┐ │        │              │
│  └────────┘ └────────┘              │
│  [ Ver galeria completa (24) → ]    │ botão contorno
├─────────────────────────────────────┤
│  Três ambientes, um só endereço     │ AMBIENTES
│  ┌─────────────────────────────────┐│ cards empilhados
│  │ [foto 16:9]                     ││ foto + nome + capacidade
│  │ Jardim · cerimônia até [x]      ││
│  └─────────────────────────────────┘│
│  ┌ Salão ... ┐  ┌ Varanda ... ┐     │ (mesmo formato, empilhados)
│  Conhecer a estrutura completa →    │
├─────────────────────────────────────┤
│  Para que tipo de celebração?       │ TIPOS DE EVENTO
│  ─ Casamentos                   →   │ lista com linhas finas
│  ─ Aniversários e 15 anos       →   │
│  ─ Formaturas                   →   │
│  ─ Eventos corporativos         →   │
├─────────────────────────────────────┤ fundo bege
│  O que está incluso,                │ INCLUSO X À PARTE
│  sem letras miúdas                  │
│  INCLUSO                            │
│  ✓ item  ✓ item  ✓ item ...         │ lista vertical
│  À PARTE / A COMBINAR               │
│  ○ item  ○ item  ○ item ...         │
│  * Itens variam conforme pacote     │
├─────────────────────────────────────┤
│  [foto varanda coberta]             │ SE CHOVER
│  E se chover?                       │
│  A cerimônia vai para a varanda...  │
├─────────────────────────────────────┤
│  Quem já celebrou aqui              │ DEPOIMENTOS
│  ┌─────────────────────────────────┐│ 1 card por vez, deslizar
│  │ "Texto do depoimento..."        ││ com indicadores ● ○ ○
│  │ — Nome · Casamento              ││
│  │ [Depoimento ilustrativo]        ││ etiqueta visível
│  └─────────────────────────────────┘│
│  Ver avaliações no Google →         │
├─────────────────────────────────────┤
│  Como funciona                      │ 3 PASSOS
│  1 Consulte a data                  │ numeração serifada grande
│  2 Visite o espaço                  │
│  3 Reserve                          │
├─────────────────────────────────────┤
│  Perguntas frequentes               │ FAQ (acordeão, teclado)
│  ▸ Posso levar meu buffet?          │
│  ▸ Qual o horário limite?           │
│  ▸ Tem estacionamento?              │
│  ▸ E se chover?                     │
│  ▸ Como reservo minha data?         │
├─────────────────────────────────────┤ fundo escuro quente
│  Sua data ainda está livre?         │ CHAMADA FINAL + FORMULÁRIO
│  [ Data do evento      📅 ]         │
│  [ Tipo de evento      ▾ ]          │
│  [ Nº de convidados      ]          │
│  [ Seu nome              ]          │
│  [ ◉ Consultar pelo WhatsApp ]      │
├─────────────────────────────────────┤
│  Recanto Aurora                     │ RODAPÉ
│  [endereço] · [telefone]            │
│  [horário de atendimento]           │
│  Como chegar → · Instagram          │
│  Início · O espaço · Galeria ...    │
│  ─────────────────────────────────  │
│  Site desenvolvido por Vitor Otávio │
└─────────────────────────────────────┘
```

**Ordem de prioridade:** quem só vê a primeira dobra já sabe o que é, onde fica, que tem prova social e como chamar no WhatsApp. Quem rola recebe primeiro as **fotos** (o critério nº 1) e depois as **respostas aos medos** (incluso, chuva, FAQ), terminando no formulário.

---

## 6. Plano técnico da Parte 2 (resumo para aprovação)

- React + TypeScript + Vite + Tailwind + React Router, 6 rotas.
- Todo o conteúdo em `src/content/siteConfig.ts`, incluindo os marcadores.
- Cores como variáveis CSS ligadas ao Tailwind (`--color-bg` off-white, `--color-sand` bege, `--color-ink` marrom-grafite, `--color-accent` verde-oliva suave, com dourado envelhecido como alternativa comentada).
- Tipografia: Cormorant Garamond (títulos) + Manrope (texto).
- Galeria: masonry por colunas CSS, filtros (Todos, Cerimônia, Recepção, Decoração, Espaço), lightbox próprio (setas, teclado, deslize, contador, legenda, fechar fora, foco preso dentro), 24 fotos do Unsplash.
- Formulário → `https://wa.me/NUMERO?text=` com `encodeURIComponent`, validação de data futura, convidados entre 1 e a capacidade máxima, nome obrigatório.

### 6.1 Checklist de SEO e publicação (pedido adicional)

Cada item abaixo será implementado e conferido antes de publicar:

| Item | Como será feito neste projeto |
|---|---|
| **robots.txt** liberando Google e IA | `public/robots.txt` com `Allow: /` para todos e regras explícitas para Googlebot, Google-Extended, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot e Bingbot, mais a linha `Sitemap:` |
| **sitemap.xml** | Gerado no build a partir das rotas e da URL base do siteConfig |
| **Title e description únicos** | Um par por página, vindo do siteConfig, com a palavra-chave da seção 3.2 |
| **Canonical** | `<link rel="canonical">` absoluto em cada página |
| **Redirect 301** | `vercel.json`: www → domínio sem www, barra final removida (`trailingSlash: false`) e `/contato` → `/consultar-data` |
| **HTML semântico, um H1 por página** | `header`, `nav`, `main`, `section`, `footer`; um H1 por rota e hierarquia H2/H3 conferida |
| **JSON-LD** | `["EventVenue","LocalBusiness"]` (EventVenue sozinho não é um tipo de negócio para o Google, por isso os dois tipos) com NAP, geo, horário e `sameAs`; `Service` para cada tipo de evento; `FAQPage` nas páginas com FAQ; `BreadcrumbList` nas páginas internas. Observação: o Google hoje só mostra o resultado rico de FAQ para sites de governo e saúde, mas o markup continua útil para buscadores e assistentes de IA lerem as respostas |
| **Texto renderizado no servidor** | Um SPA do Vite entrega HTML vazio. Vou **pré-renderizar as 6 rotas no build (SSG)**, gerando um HTML completo por página, com texto, meta tags e JSON-LD já no arquivo. Continua sendo um site estático na Vercel, sem servidor |
| **NAP igual ao Google Meu Negócio** | Nome, endereço e telefone vêm de **um único objeto** no siteConfig e são usados no rodapé, na página de contato e no JSON-LD. Basta copiar exatamente do Perfil da Empresa do cliente uma vez |
| **Imagens com ALT em WebP** | URLs do Unsplash com `fm=webp`, `w` por tamanho e `srcset`; ALT descritivo em português no siteConfig. Para o cliente real, o README explica como converter as fotos próprias para WebP |
| **Nenhum noindex esquecido** | Busca por `noindex` no build final. Atenção: a Vercel coloca `noindex` automaticamente nas URLs de *preview*; só a URL de produção é indexável, o que é o esperado |
| **Open Graph** | Imagem, título e descrição por página |

**Observação honesta para o demo:** como o espaço é fictício, o NAP e o `sameAs` terão marcadores. Antes de entregar a um cliente real, esses campos precisam ser preenchidos para o SEO local funcionar.

---

## Fontes consultadas

- [Casamentos.com.br: chácaras para casamento](https://www.casamentos.com.br/chacara-casamento)
- [Chácara Sunshine](https://www.casamentos.com.br/chacara-casamento/chacara-sunshine--e291933) · [Chácara Portal Country](https://www.casamentos.com.br/chacara-casamento/chacara-portal-country--e148176) · [Chácara Fiorese](https://www.casamentos.com.br/chacara-casamento/chacara-fiorese-eventos--e128646)
- [Festejar Salão Nobre](https://www.casamentos.com.br/salao-casamento/festejar-salao-nobre--e223412) · [Lunar Casa de Festas](https://www.casamentos.com.br/casa-para-casamento/lunar-casa-de-festas--e175467) · [Evento Brasil](https://www.casamentos.com.br/salao-casamento/evento-brasil--e134337)
- [Conselhos para reservar o local da recepção](https://www.casamentos.com.br/artigos/conselhos-para-reservar-o-lugar-da-recepcao--c2488)
- [A importância de ter um plano B](https://www.casamentos.com.br/artigos/a-importancia-de-ter-um-plano-b--c6753)
- [16 gastos esquecidos no orçamento do casamento](https://www.casamentos.com.br/artigos/6-gastos-que-voce-esqueceu-de-incluir-no-orcamento-do-casamento--c6335)
- [Espaço Itaboraí Eventos](https://www.casamentos.com.br/sitio-casamento/espaco-itaborai-eventos--e426711) · [Recanto Santa Rita](https://www.casamentos.com.br/sitio-casamento/recanto-santa-rita--e107110)
