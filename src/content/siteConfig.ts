/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TODO O CONTEÚDO DO SITE FICA AQUI.
 *
 *  Para entregar a um cliente real, troque os textos, as fotos e os contatos
 *  deste arquivo. Nenhum componente tem texto fixo.
 *
 *  Marcadores entre colchetes, como "[nota no Google]", aparecem destacados
 *  no site até serem preenchidos. Nos dados estruturados (SEO), campos com
 *  colchetes ou vazios são simplesmente omitidos.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ───────────── Tipos ───────────── */

export type PhotoCategory = "cerimonia" | "recepcao" | "decoracao" | "espaco";

export interface Photo {
  /** URL do Unsplash (sem parâmetros) ou caminho local, ex.: "/fotos/jardim.webp" */
  src: string;
  /** Proporção original (só a razão importa), evita a grade "pular" ao carregar */
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: PhotoCategory;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSeo {
  /** Título da aba e do Google (até ~60 caracteres) */
  title: string;
  /** Descrição do Google (até ~155 caracteres) */
  description: string;
  /** Palavra-chave principal da página (referência para quem edita) */
  keyword: string;
  /** Foto usada no compartilhamento (WhatsApp, redes) */
  ogImage: string;
  ogImageAlt: string;
}

export interface PageHero {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  /** Vídeo opcional (.mp4, sem som, curto). Se vazio, usa a foto. A foto vira a capa do vídeo. */
  video?: string;
}

/* ───────────── Helpers de imagem ───────────── */

/** Monta a URL base de uma foto do Unsplash a partir do ID. */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

/* ───────────── Site e negócio (NAP) ───────────── */

export const site = {
  /** Endereço final do site, sem barra no fim. Usado em canonical, sitemap e Open Graph. */
  url: "https://recanto-aurora.vercel.app",
  lang: "pt-BR",
  locale: "pt_BR",
  /** Cor da barra do navegador no celular */
  themeColor: "#142b22",
};

/**
 * Nome, endereço e telefone (NAP).
 * Copie EXATAMENTE como está no Perfil da Empresa no Google do cliente:
 * mesma grafia, mesma abreviação, mesmo telefone. Isso pesa no SEO local.
 */
export const business = {
  name: "Recanto Aurora",
  shortDescription: "Espaço para casamentos, aniversários, formaturas e eventos corporativos.",
  /** Só números, com DDI e DDD. Ex.: "5531999999999". Vazio = o WhatsApp abre para a pessoa escolher o contato. */
  whatsapp: "",
  /** Telefone como aparece no Google, ex.: "(31) 99999-9999" */
  phoneDisplay: "[telefone]",
  email: "[e-mail]",
  address: {
    street: "[rua e número]",
    neighborhood: "[bairro]",
    city: "[cidade]",
    state: "[UF]",
    postalCode: "[CEP]",
    country: "BR",
  },
  /** Coordenadas (Google Maps → clique com o botão direito no local). Vazias = omitidas no SEO. */
  geo: { latitude: "", longitude: "" },
  /** Link "Como chegar" (Google Maps → Compartilhar → Copiar link) */
  mapsUrl: "https://www.google.com/maps",
  /** Link das avaliações no Google */
  googleReviewsUrl: "https://www.google.com/maps",
  /** Horário de atendimento (visitas e WhatsApp) */
  openingHours: [
    { days: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { days: ["Saturday"], opens: "09:00", closes: "13:00" },
  ],
  openingHoursText: "Atendimento: terça a sexta, 9h às 18h · sábado, 9h às 13h",
  /** Faixa de preço para o Google, ex.: "$$" ou "R$ 8.000 a R$ 20.000" */
  priceRange: "[faixa de preço]",
  /** Perfis oficiais (Instagram, Facebook, Google Maps...). Vão para o "sameAs" do SEO. */
  sameAs: [] as string[],
  instagramUrl: "",
  instagramLabel: "Instagram",
};

/* ───────────── Prova social e números (marcadores) ───────────── */

export const proof = {
  googleRating: "[nota no Google]",
  reviewCount: "[nº de avaliações]",
  eventsCount: "[nº de eventos realizados]",
  ratingLabel: "no Google",
  reviewsLabel: "avaliações",
  eventsLabel: "eventos realizados",
};

export const facts = {
  maxGuests: "[capacidade máxima]",
  area: "[área total]",
  rooms: "3",
  parkingSpots: "[nº de vagas]",
  endTime: "[horário limite]",
  rainDecisionDeadline: "[prazo]",
};

/* ───────────── Textos de interface ───────────── */

export const ui = {
  skipToContent: "Pular para o conteúdo",
  menuOpen: "Abrir menu",
  menuClose: "Fechar menu",
  navLabel: "Navegação principal",
  breadcrumbLabel: "Você está em",
  homeCrumb: "Início",
  whatsappFloating: "Conversar no WhatsApp",
  opensWhatsapp: "(abre o WhatsApp)",
  opensNewTab: "(abre em nova aba)",
  markerHint: "Dado a preencher",
  learnMore: "Saiba mais",
  capacityLabel: "Capacidade",
  formatsLabel: {
    dinner: "Jantar",
    cocktail: "Coquetel",
    auditorium: "Auditório",
  },
  guestsUnit: "pessoas",
  illustrativeTag: "Depoimento ilustrativo",
  testimonialsPrev: "Depoimento anterior",
  testimonialsNext: "Próximo depoimento",
  testimonialsGoTo: "Ir para o depoimento",
  gallery: {
    filtersLabel: "Filtrar fotos por categoria",
    all: "Todos",
    openPhoto: "Ampliar foto",
    counter: "{atual} de {total}",
    close: "Fechar galeria",
    prev: "Foto anterior",
    next: "Próxima foto",
    dialogLabel: "Foto ampliada",
    showing: "{total} fotos",
    swipeHint: "Deslize para ver as fotos",
  },
  categories: {
    cerimonia: "Cerimônia",
    recepcao: "Recepção",
    decoracao: "Decoração",
    espaco: "Espaço",
  } satisfies Record<PhotoCategory, string>,
  footer: {
    navTitle: "Páginas",
    contactTitle: "Contato",
    visitTitle: "Visite",
    directions: "Como chegar",
    creditPrefix: "Site desenvolvido por",
    creditName: "Vitor Otávio",
    creditUrl: "https://portfolio.vitorotavio.workers.dev",
    rights: "Todos os direitos reservados.",
  },
};

/* ───────────── Navegação ───────────── */

export const nav = [
  { label: "Início", to: "/" },
  { label: "O espaço", to: "/o-espaco" },
  { label: "Galeria", to: "/galeria" },
  { label: "Casamentos", to: "/casamentos" },
  { label: "Outros eventos", to: "/eventos" },
];

export const navCta = { label: "Consultar data", to: "/consultar-data" };

/* ───────────── Mensagens do WhatsApp ───────────── */

export const whatsappMessages = {
  /** Mensagem do botão flutuante e dos botões gerais */
  general: "Olá! Vi o site do Recanto Aurora e gostaria de mais informações.",
  /** Usada pelo formulário. {nome}, {data}, {evento} e {convidados} são substituídos. */
  dateCheck:
    "Olá! Meu nome é {nome} e gostaria de saber se o dia {data} está disponível para {evento} de cerca de {convidados} convidados.",
  visit: "Olá! Gostaria de agendar uma visita ao Recanto Aurora.",
};

/* ───────────── Tipos de evento (formulário + páginas) ───────────── */

export const eventTypes = [
  { id: "casamento", label: "Casamento", inMessage: "um casamento" },
  { id: "aniversario", label: "Aniversário ou 15 anos", inMessage: "uma festa de aniversário" },
  { id: "formatura", label: "Formatura", inMessage: "uma formatura" },
  { id: "corporativo", label: "Evento corporativo", inMessage: "um evento corporativo" },
  { id: "outro", label: "Outro tipo de evento", inMessage: "um evento" },
];

/* ───────────── Formulário "Consultar data" ───────────── */

export const dateForm = {
  title: "Sua data ainda está livre?",
  text: "As datas são reservadas por ordem de confirmação. Pergunte agora: a resposta vem do espaço pelo WhatsApp.",
  fields: {
    date: { label: "Data do evento" },
    type: { label: "Tipo de evento", placeholder: "Selecione" },
    guests: { label: "Nº aproximado de convidados", placeholder: "Ex.: 150" },
    name: { label: "Seu nome", placeholder: "Como podemos te chamar?" },
  },
  submit: "Consultar pelo WhatsApp",
  note: "O site não mostra disponibilidade: quem confirma a data é a equipe do espaço, pelo WhatsApp.",
  errors: {
    dateRequired: "Escolha a data do evento.",
    datePast: "Escolha uma data a partir de hoje.",
    typeRequired: "Selecione o tipo de evento.",
    guestsRequired: "Informe quantos convidados, mais ou menos.",
    guestsInvalid: "Use um número entre 1 e 5.000.",
    nameRequired: "Digite seu nome.",
    nameInvalid: "Digite um nome com pelo menos 2 letras.",
    summary: "Confira os campos destacados.",
  },
  success: "Abrimos o WhatsApp com a sua mensagem pronta. Não abriu?",
  successLink: "Toque aqui para abrir.",
};

/* ───────────── Fotos (galeria) ───────────── */

export const photos: Photo[] = [
  {
    src: unsplash("1469371670807-013ccf25f16a"), width: 1500, height: 1000, category: "cerimonia",
    alt: "Corredor da cerimônia ao ar livre com cadeiras de madeira, arranjos altos de rosas e um arco de tecido branco ao fundo",
    caption: "Jardim montado para a cerimônia",
  },
  {
    src: unsplash("1510076857177-7470076d4098"), width: 1500, height: 1000, category: "espaco",
    alt: "Salão com estrutura de madeira, tecidos brancos no teto, lustre de cristal e cortina de luzes ao fundo",
    caption: "Salão principal antes da montagem",
  },
  {
    src: unsplash("1519225421980-715cb0215aed"), width: 1500, height: 1000, category: "recepcao",
    alt: "Mesa comprida com toalha branca, guardanapos xadrez azul, taças e pequenos vasos de flores do campo",
    caption: "Mesa imperial da recepção",
  },
  {
    src: unsplash("1535254973040-607b474cb50d"), width: 1000, height: 1500, category: "decoracao",
    alt: "Bolo de casamento branco de quatro andares decorado com rosas em tons de rosa e creme",
    caption: "Bolo da noiva",
  },
  {
    src: unsplash("1583939003579-730e3918a45a"), width: 1000, height: 1500, category: "cerimonia",
    alt: "Noivos saindo da cerimônia sob chuva de pétalas, cercados por madrinhas de vestido azul",
    caption: "Saída dos noivos",
  },
  {
    src: unsplash("1527529482837-4698179dc6ce"), width: 1500, height: 1000, category: "recepcao",
    alt: "Convidados erguendo taças em um brinde, sob cordões de lâmpadas acesas",
    caption: "Brinde na recepção",
  },
  {
    src: unsplash("1513278974582-3e1b4a4fa21e"), width: 1000, height: 1500, category: "espaco",
    alt: "Salão claro com janelas altas, cortinas brancas, sofá ao fundo e velas espalhadas pelo chão",
    caption: "Salão das janelas, área coberta",
  },
  {
    src: unsplash("1507504031003-b417219a0fde"), width: 1500, height: 1000, category: "decoracao",
    alt: "Placa de madeira com as palavras Mr & Mrs pendurada entre galhos com flores brancas",
    caption: "Detalhe da decoração",
  },
  {
    src: unsplash("1523438885200-e635ba2c371e"), width: 1000, height: 1500, category: "cerimonia",
    alt: "Gazebo branco decorado com flores ao fim de um corredor de cadeiras brancas e tapete rosa",
    caption: "Altar no gazebo",
  },
  {
    src: unsplash("1511795409834-ef04bbd61622"), width: 1500, height: 1000, category: "recepcao",
    alt: "Mesa posta com pratos brancos, taças de cristal e arranjo de flores coloridas ao centro",
    caption: "Mesa dos convidados",
  },
  {
    src: unsplash("1515934751635-c81c6bc9a2d8"), width: 1500, height: 1000, category: "decoracao",
    alt: "Duas alianças douradas apoiadas sobre um buquê de rosas cor-de-rosa",
    caption: "Alianças",
  },
  {
    src: unsplash("1522673607200-164d1b6ce486"), width: 1500, height: 1000, category: "cerimonia",
    alt: "Duas cadeiras brancas decoradas com flores sobre o gramado, à beira de um lago",
    caption: "Cadeiras dos noivos no gramado",
  },
  {
    src: unsplash("1519167758481-83f550bb49b3"), width: 1550, height: 1000, category: "espaco",
    alt: "Salão de banquetes com mesas redondas, toalhas claras, cadeiras douradas e lustres acesos",
    caption: "Salão montado para jantar",
  },
  {
    src: unsplash("1467810563316-b5476525c0f9"), width: 1500, height: 1000, category: "recepcao",
    alt: "Mãos segurando velas faiscantes acesas ao anoitecer",
    caption: "Momento das estrelinhas",
  },
  {
    src: unsplash("1525258946800-98cfd641d0de"), width: 1000, height: 1500, category: "decoracao",
    alt: "Noiva de vestido branco segurando buquê de rosas cor de pêssego e flores brancas",
    caption: "Buquê da noiva",
  },
  {
    src: unsplash("1511285560929-80b456fea0bc"), width: 1500, height: 1000, category: "cerimonia",
    alt: "Noivos de mãos dadas no altar ao ar livre, com balões vermelhos e convidados ao fundo",
    caption: "Cerimônia ao ar livre",
  },
  {
    src: unsplash("1478146059778-26028b07395a"), width: 1540, height: 1000, category: "decoracao",
    alt: "Mesa de doces com bolos, cupcakes, velas brancas e garrafa de espumante diante de uma parede de tijolos",
    caption: "Mesa de doces",
  },
  {
    src: unsplash("1555244162-803834f70033"), width: 1500, height: 1000, category: "recepcao",
    alt: "Buffet com travessas de salgados, saladas e petiscos decoradas com flores brancas",
    caption: "Buffet servido no salão",
  },
  {
    src: unsplash("1546032996-6dfacbacbf3f"), width: 1000, height: 1410, category: "cerimonia",
    alt: "Noivos abraçados, cobertos pelo véu, em um campo de trigo ao entardecer",
    caption: "Fotos dos noivos ao entardecer",
  },
  {
    src: unsplash("1600585154340-be6161a56a0c"), width: 1500, height: 1000, category: "espaco",
    alt: "Casa de madeira e vidro com luzes acesas, árvore grande e gramado ao anoitecer",
    caption: "Casa-sede ao anoitecer",
  },
  {
    src: unsplash("1520342868574-5fa3804e551c"), width: 1500, height: 1000, category: "recepcao",
    alt: "Noivos dançando abraçados diante de uma janela com cortinas, em foto preto e branco",
    caption: "Primeira dança",
  },
  {
    src: unsplash("1550005809-91ad75fb315f"), width: 1500, height: 1000, category: "decoracao",
    alt: "Noiva e noivo lado a lado, ela segurando buquê de eucalipto e rosas claras",
    caption: "Buquê de eucalipto",
  },
  {
    src: unsplash("1591604466107-ec97de577aff"), width: 1500, height: 1000, category: "cerimonia",
    alt: "Noivos abraçados à beira de um lago cercado por árvores com folhas douradas",
    caption: "Ensaio à beira do lago",
  },
  {
    src: unsplash("1465495976277-4387d4b0b4c6"), width: 1500, height: 1000, category: "cerimonia",
    alt: "Mãos dos noivos com alianças sobre um buquê de rosas cor de pêssego",
    caption: "Mãos dadas no altar",
  },
  {
    src: unsplash("1519741497674-611481863552"), width: 1500, height: 1000, category: "decoracao",
    alt: "Noiva segurando buquê de flores em meia-luz, com o noivo ao fundo",
    caption: "Buquê em luz de fim de tarde",
  },
  {
    src: unsplash("1606216794074-735e91aa2c92"), width: 1000, height: 1500, category: "cerimonia",
    alt: "Noivos caminhando de braços dados no gramado, sob uma palmeira ao entardecer",
    caption: "Caminhada pelo jardim",
  },
  {
    src: unsplash("1460978812857-470ed1c77af0"), width: 1500, height: 875, category: "cerimonia",
    alt: "Noivos se beijando com o véu levantado pelo vento, em foto preto e branco",
    caption: "O beijo",
  },
];

/* ───────────── Ambientes ───────────── */

export const spaces = [
  {
    name: "Jardim",
    summary: "Gramado arborizado para cerimônias ao ar livre e fotos ao entardecer.",
    description:
      "O jardim recebe a cerimônia com o altar ao fundo e espaço para os convidados sentados. É também onde acontecem as fotos dos noivos e das famílias.",
    image: unsplash("1469371670807-013ccf25f16a"),
    imageAlt: "Corredor da cerimônia no jardim, com cadeiras de madeira e arranjos de rosas",
    capacity: { dinner: "[nº]", cocktail: "[nº]", auditorium: "[nº]" },
  },
  {
    name: "Salão principal",
    summary: "Recepção, jantar e pista de dança em um só ambiente.",
    description:
      "Estrutura de madeira, pé-direito alto e iluminação cênica. Recebe o jantar, a pista de dança e o palco para banda ou DJ.",
    image: unsplash("1510076857177-7470076d4098"),
    imageAlt: "Salão principal com estrutura de madeira, tecidos no teto e lustre de cristal",
    capacity: { dinner: "[nº]", cocktail: "[nº]", auditorium: "[nº]" },
  },
  {
    name: "Salão das janelas",
    summary: "Área coberta e clara para coquetel, cerimônia em dia de chuva e eventos menores.",
    description:
      "Ambiente coberto com janelas do chão ao teto. É o plano B da cerimônia em dia de chuva e funciona bem para coquetéis, reuniões e festas menores.",
    image: unsplash("1513278974582-3e1b4a4fa21e"),
    imageAlt: "Salão claro com janelas altas, cortinas brancas e velas no chão",
    capacity: { dinner: "[nº]", cocktail: "[nº]", auditorium: "[nº]" },
  },
];

/* ───────────── Incluso x à parte ───────────── */

export const included = {
  label: "Na locação",
  title: "O que está incluso, sem letras miúdas",
  text: "Você sabe desde o começo o que vem com a locação e o que é contratado à parte.",
  includedTitle: "Incluso na locação",
  includedItems: [
    "Mesas, cadeiras e toalhas básicas",
    "Cozinha de apoio para o buffet",
    "Sala de preparação para noivos ou aniversariantes",
    "Gerador de energia",
    "Banheiros com ar-condicionado",
    "Estacionamento",
    "Limpeza antes e depois do evento",
    "Segurança durante o evento",
  ],
  extraTitle: "À parte ou a combinar",
  extraItems: [
    "Buffet e bebidas",
    "Decoração e flores",
    "Som, iluminação e DJ ou banda",
    "Hora extra além do horário contratado",
    "Taxa para fornecedor de fora da lista indicada",
    "Taxa do ECAD (direitos de música), quando houver",
  ],
  note: "Os itens variam conforme o pacote. A lista completa vai junto com a proposta.",
};

/* ───────────── Estrutura ───────────── */

export const amenities = [
  { icon: "car", label: "Estacionamento", detail: `${facts.parkingSpots} vagas no local` },
  { icon: "umbrella", label: "Plano B para chuva", detail: "Área coberta com a mesma montagem" },
  { icon: "zap", label: "Gerador próprio", detail: "Energia garantida durante o evento" },
  { icon: "accessibility", label: "Acessibilidade", detail: "Rampas e banheiro adaptado" },
  { icon: "sofa", label: "Sala de preparação", detail: "Para noivos, debutantes e aniversariantes" },
  { icon: "chefHat", label: "Cozinha de apoio", detail: "Para o buffet trabalhar com conforto" },
  { icon: "wifi", label: "Wi-Fi", detail: "Para fornecedores e eventos corporativos" },
  { icon: "volume", label: "Som até " + facts.endTime, detail: "Horário combinado em contrato" },
] as const;

/* ───────────── Depoimentos (ILUSTRATIVOS) ───────────── */

/**
 * ATENÇÃO: depoimentos de exemplo. Troque por depoimentos reais (com autorização)
 * e mude `illustrative` para false. Enquanto for true, o site mostra a etiqueta
 * "Depoimento ilustrativo".
 */
export const testimonials = [
  {
    quote:
      "Visitamos o espaço antes de fechar e era igual às fotos. No dia choveu e a cerimônia foi para a área coberta sem nenhum susto.",
    name: "Ana e Pedro",
    event: "Casamento",
    illustrative: true,
  },
  {
    quote:
      "Recebemos a lista do que estava incluso logo na primeira conversa. Não apareceu nenhum custo novo depois.",
    name: "Juliana",
    event: "Festa de 15 anos da filha",
    illustrative: true,
  },
  {
    quote:
      "Precisávamos de estacionamento e Wi-Fi para a convenção da equipe. Tudo funcionou e a equipe respondeu rápido no WhatsApp.",
    name: "Marcos",
    event: "Evento corporativo",
    illustrative: true,
  },
];

/* ───────────── Perguntas frequentes (diferentes por página) ───────────── */

export const faqs = {
  home: [
    {
      question: "Posso levar meu próprio buffet e decoração?",
      answer:
        "Sim. Você pode trazer seus fornecedores ou escolher da nossa lista de indicados. Para fornecedores de fora da lista, pode haver uma taxa, informada na proposta.",
    },
    {
      question: "Qual o horário limite do evento?",
      answer: `O som vai até as ${facts.endTime}, por respeito à vizinhança. A hora extra pode ser combinada com antecedência, conforme a disponibilidade.`,
    },
    {
      question: "Tem estacionamento?",
      answer: `Sim, são ${facts.parkingSpots} vagas dentro do espaço, incluídas na locação.`,
    },
    {
      question: "O que acontece se chover?",
      answer: `A cerimônia vai para o Salão das janelas, que é coberto e recebe a mesma montagem. A decisão é tomada junto com você até ${facts.rainDecisionDeadline} antes do evento.`,
    },
    {
      question: "Como reservo minha data?",
      answer:
        "Consulte a data pelo WhatsApp, agende uma visita e, com a proposta aprovada, a data fica reservada para você mediante contrato.",
    },
  ],
  espaco: [
    {
      question: "Quantas pessoas cabem no espaço?",
      answer: `Até ${facts.maxGuests} convidados no total. A capacidade de cada ambiente muda conforme o formato (jantar, coquetel ou auditório) e está detalhada nesta página.`,
    },
    {
      question: "O espaço é acessível para pessoas com mobilidade reduzida?",
      answer: "Sim. Os ambientes têm rampas de acesso e há banheiro adaptado.",
    },
    {
      question: "Posso visitar antes de fechar?",
      answer: "Sim, e recomendamos. As visitas são agendadas pelo WhatsApp, dentro do horário de atendimento.",
    },
    {
      question: "Tem gerador de energia?",
      answer: "Sim. O gerador faz parte da estrutura e está incluso na locação.",
    },
  ],
  casamentos: [
    {
      question: "Dá para fazer a cerimônia e a festa no mesmo lugar?",
      answer:
        "Sim. A cerimônia acontece no jardim (ou no Salão das janelas, se chover) e a recepção no salão principal, sem deslocamento dos convidados.",
    },
    {
      question: "Vocês aceitam cerimônia religiosa com celebrante de fora?",
      answer: "Sim. O celebrante é escolhido pelo casal, e o espaço cuida da montagem do altar e das cadeiras.",
    },
    {
      question: "Tem sala para a noiva e o noivo se arrumarem?",
      answer: "Sim, a sala de preparação está inclusa e fica disponível desde a manhã do dia do evento.",
    },
    {
      question: "Com quanto tempo de antecedência devo reservar?",
      answer:
        "Datas de sábado nos meses mais procurados costumam ser reservadas com antecedência. Consulte a sua data o quanto antes pelo WhatsApp.",
    },
  ],
  eventos: [
    {
      question: "Vocês emitem nota fiscal para empresas?",
      answer: "Sim, a locação para eventos corporativos é feita com contrato e nota fiscal.",
    },
    {
      question: "Dá para fazer evento durante a semana?",
      answer: "Sim. Eventos corporativos, formaturas e confraternizações podem acontecer em dias úteis, conforme a disponibilidade.",
    },
    {
      question: "A comissão de formatura pode visitar o espaço?",
      answer: "Sim. Agende pelo WhatsApp e a comissão conhece os ambientes e recebe a proposta.",
    },
    {
      question: "Tem estrutura para palestra ou apresentação?",
      answer: "Sim. O salão pode ser montado em formato auditório, com Wi-Fi. Projetor e som podem ser combinados à parte.",
    },
  ],
};

/* ───────────── Páginas ───────────── */

export const pages = {
  home: {
    seo: {
      title: `Recanto Aurora | Espaço para eventos em ${business.address.city}`,
      description:
        "Espaço para casamentos, aniversários, formaturas e eventos corporativos. Veja fotos reais dos ambientes, a capacidade e o que está incluso.",
      keyword: `espaço para eventos em ${business.address.city}`,
      ogImage: unsplash("1469371670807-013ccf25f16a"),
      ogImageAlt: "Jardim do Recanto Aurora montado para cerimônia de casamento",
    } satisfies PageSeo,
    hero: {
      eyebrow: "Espaço para casamentos e eventos",
      title: `Casamentos e celebrações em ${business.address.city}`,
      subtitle: `Um espaço que você pode conhecer antes de visitar: jardim para a cerimônia, salão para a festa e área coberta para dias de chuva. Até ${facts.maxGuests} convidados.`,
      image: unsplash("1469371670807-013ccf25f16a"),
      imageAlt: "Corredor da cerimônia ao ar livre com cadeiras de madeira e arranjos de rosas",
      video: "",
    } satisfies PageHero,
    intro: {
      label: "O espaço",
      title: "Um lugar para celebrar do jeito que você viu nas fotos",
      text: "Jardim, salão e área coberta no mesmo endereço. Você sabe quantas pessoas cabem em cada ambiente e o que vem incluso desde a primeira conversa.",
      cta: "Conhecer o espaço",
      image: unsplash("1546032996-6dfacbacbf3f"),
      imageAlt: "Noivos abraçados, cobertos pelo véu, em um campo ao entardecer",
      detailImage: unsplash("1515934751635-c81c6bc9a2d8"),
      detailImageAlt: "Duas alianças douradas sobre um buquê de rosas cor-de-rosa",
    },
    primaryCta: "Consultar data no WhatsApp",
    secondaryCta: "Ver fotos do espaço",
    facts: [
      { value: facts.maxGuests, label: "convidados, no máximo" },
      { value: `${facts.area} m²`, label: `${facts.rooms} ambientes` },
      { value: facts.parkingSpots, label: "vagas de estacionamento" },
      { value: "Plano B", label: "área coberta para chuva" },
    ],
    gallery: {
      label: "Galeria",
      title: "Veja o espaço como ele é",
      text: "Fotos de eventos realizados aqui, organizadas por ambiente.",
      cta: "Ver galeria completa",
    },
    spaces: {
      label: "Ambientes",
      title: "Três ambientes, um só endereço",
      text: "Cada ambiente tem uma função e uma capacidade própria.",
      cta: "Conhecer a estrutura completa",
    },
    events: {
      label: "Celebrações",
      title: "Para que tipo de celebração?",
      image: unsplash("1583939003579-730e3918a45a"),
      imageAlt: "Noivos saindo da cerimônia sob chuva de pétalas",
      items: [
        { label: "Casamentos", text: "Cerimônia e recepção no mesmo lugar.", to: "/casamentos" },
        { label: "Aniversários e 15 anos", text: "Festas para a família e os amigos.", to: "/eventos#aniversarios" },
        { label: "Formaturas", text: "Baile e jantar com pista de dança.", to: "/eventos#formaturas" },
        { label: "Eventos corporativos", text: "Confraternizações, convenções e lançamentos.", to: "/eventos#corporativos" },
      ],
    },
    rain: {
      label: "Plano B",
      title: "E se chover?",
      text: `A cerimônia vai para o Salão das janelas, que é coberto e recebe a mesma montagem. A decisão é tomada com você até ${facts.rainDecisionDeadline} antes do evento.`,
      image: unsplash("1513278974582-3e1b4a4fa21e"),
      imageAlt: "Salão coberto e claro, com janelas altas e cortinas brancas",
    },
    testimonials: {
      title: "Quem já celebrou aqui",
      cta: "Ver avaliações no Google",
    },
    steps: {
      label: "Como funciona",
      title: "Da primeira mensagem à data reservada",
      items: [
        { title: "Consulte a data", text: "Mande a data, o tipo de evento e o número de convidados pelo WhatsApp." },
        { title: "Visite o espaço", text: "Agende uma visita para conhecer os ambientes pessoalmente." },
        { title: "Reserve", text: "Com a proposta aprovada, a data fica reservada para você." },
      ],
    },
    faqTitle: "Perguntas frequentes",
  },

  espaco: {
    seo: {
      title: `O espaço: ambientes e estrutura | Recanto Aurora`,
      description: `Jardim, salão principal e área coberta. Capacidade por formato, estacionamento, gerador e o que está incluso na locação em ${business.address.city}.`,
      keyword: `espaço com estrutura para eventos em ${business.address.city}`,
      ogImage: unsplash("1510076857177-7470076d4098"),
      ogImageAlt: "Salão principal do Recanto Aurora",
    } satisfies PageSeo,
    hero: {
      eyebrow: "O espaço",
      title: "Ambientes e estrutura do Recanto Aurora",
      subtitle: "Tudo o que você precisa saber antes de visitar: quanto cabe, o que está incluso e o que acontece se chover.",
      image: unsplash("1510076857177-7470076d4098"),
      imageAlt: "Salão com estrutura de madeira, tecidos brancos no teto e lustre de cristal",
    } satisfies PageHero,
    spacesLabel: "Ambientes",
    spacesTitle: "Os ambientes",
    spacesText: "A capacidade muda conforme o formato do evento. Use a tabela como referência e confirme na visita.",
    amenitiesLabel: "Estrutura",
    amenitiesTitle: "Pensado para o dia funcionar",
    visitTitle: "Prefere ver de perto?",
    visitText: "Agende uma visita e conheça cada ambiente com calma.",
    visitCta: "Agendar visita pelo WhatsApp",
    faqTitle: "Dúvidas sobre o espaço",
  },

  galeria: {
    seo: {
      title: `Galeria de fotos do espaço | Recanto Aurora`,
      description:
        "Fotos de cerimônias, recepções, decoração e dos ambientes do Recanto Aurora. Filtre por categoria e veja cada foto em tela cheia.",
      keyword: "fotos do espaço de eventos Recanto Aurora",
      ogImage: unsplash("1519225421980-715cb0215aed"),
      ogImageAlt: "Mesa da recepção posta com flores do campo",
    } satisfies PageSeo,
    hero: {
      eyebrow: "Galeria",
      title: "Fotos do espaço e dos eventos",
      subtitle: "Cerimônias, recepções, detalhes de decoração e os ambientes como eles são.",
      image: unsplash("1519225421980-715cb0215aed"),
      imageAlt: "Mesa comprida com toalha branca, taças e vasos de flores do campo",
    } satisfies PageHero,
    ctaTitle: "Gostou do que viu?",
    ctaText: "Consulte sua data ou agende uma visita para conhecer pessoalmente.",
  },

  casamentos: {
    seo: {
      title: `Espaço para casamento em ${business.address.city} | Recanto Aurora`,
      description:
        "Cerimônia no jardim e festa no salão, no mesmo lugar, com plano B coberto para chuva. Veja fotos, roteiro do dia e consulte sua data pelo WhatsApp.",
      keyword: `espaço para casamento em ${business.address.city}`,
      ogImage: unsplash("1591604466107-ec97de577aff"),
      ogImageAlt: "Noivos abraçados à beira do lago",
    } satisfies PageSeo,
    hero: {
      eyebrow: "Casamentos",
      title: `Espaço para casamento em ${business.address.city}`,
      subtitle: "Cerimônia no jardim e festa no salão, sem deslocamento e com plano B coberto para chuva.",
      image: unsplash("1591604466107-ec97de577aff"),
      imageAlt: "Noivos abraçados à beira de um lago com árvores de folhas douradas",
    } satisfies PageHero,
    introLabel: "Casamentos",
    introTitle: "Do sim à última música, no mesmo lugar",
    introImage: unsplash("1523438885200-e635ba2c371e"),
    introImageAlt: "Gazebo branco decorado com flores ao fim de um corredor de cadeiras brancas",
    introText:
      "Seus convidados não precisam trocar de endereço entre a cerimônia e a festa. A equipe do espaço acompanha a montagem, recebe os fornecedores e cuida para que o horário combinado seja cumprido.",
    timelineLabel: "O dia",
    timelineTitle: "Como costuma ser o dia",
    timelineNote: "Roteiro de referência. Os horários são combinados com cada casal.",
    timeline: [
      { time: "Manhã", title: "Chegada dos fornecedores", text: "Buffet, decoração e som montam com acesso pela entrada de serviço." },
      { time: "Tarde", title: "Preparação", text: "Noiva, noivo e família se arrumam na sala de preparação." },
      { time: "Fim de tarde", title: "Cerimônia", text: "No jardim ou, se chover, no Salão das janelas." },
      { time: "Logo depois", title: "Coquetel e fotos", text: "Convidados no coquetel enquanto os noivos fazem as fotos no jardim." },
      { time: "Noite", title: "Recepção e pista", text: "Jantar e festa no salão principal." },
      { time: facts.endTime, title: "Encerramento", text: "Fim do som, conforme o horário em contrato." },
    ],
    galleryLabel: "Galeria",
    galleryTitle: "Casamentos realizados aqui",
    galleryCta: "Ver todas as fotos",
    testimonialsTitle: "O que dizem os casais",
    faqTitle: "Dúvidas de noivos",
  },

  eventos: {
    seo: {
      title: `Espaço para festas e eventos corporativos em ${business.address.city} | Recanto Aurora`,
      description:
        "Aniversários, festas de 15 anos, formaturas e eventos de empresa com estacionamento, Wi-Fi e área coberta. Consulte a data pelo WhatsApp.",
      keyword: `espaço para festas e eventos corporativos em ${business.address.city}`,
      ogImage: unsplash("1527529482837-4698179dc6ce"),
      ogImageAlt: "Convidados brindando sob cordões de luzes",
    } satisfies PageSeo,
    hero: {
      eyebrow: "Outros eventos",
      title: "Aniversários, formaturas e eventos corporativos",
      subtitle: "A mesma estrutura dos casamentos, adaptada ao seu formato de evento.",
      image: unsplash("1527529482837-4698179dc6ce"),
      imageAlt: "Convidados erguendo taças em um brinde, sob cordões de lâmpadas",
    } satisfies PageHero,
    blocks: [
      {
        id: "aniversarios",
        eventType: "aniversario",
        title: "Aniversários e 15 anos",
        text: "Festa para a família e os amigos, com salão, pista de dança e sala de preparação para a aniversariante.",
        bullets: ["Sala de preparação inclusa", "Pista de dança e espaço para DJ", "Pode trazer seu próprio buffet"],
        image: unsplash("1478146059778-26028b07395a"),
        imageAlt: "Mesa de doces com bolos, cupcakes e velas diante de uma parede de tijolos",
        cta: "Consultar data para aniversário",
      },
      {
        id: "formaturas",
        eventType: "formatura",
        title: "Formaturas",
        text: "Baile e jantar para a turma e as famílias, com estacionamento e horário de término definido em contrato.",
        bullets: [`Até ${facts.maxGuests} convidados`, `${facts.parkingSpots} vagas de estacionamento`, "Visita para a comissão de formatura"],
        image: unsplash("1533174072545-7a4b6ad7a6c3"),
        imageAlt: "Pista cheia com chuva de confete sob luzes de palco",
        cta: "Consultar data para formatura",
      },
      {
        id: "corporativos",
        eventType: "corporativo",
        title: "Eventos corporativos",
        text: "Confraternizações, convenções, treinamentos e lançamentos, com contrato e nota fiscal.",
        bullets: ["Montagem em formato auditório", "Wi-Fi e estacionamento", "Datas durante a semana"],
        image: unsplash("1540575467063-178a50c2df87"),
        imageAlt: "Plateia sentada em um auditório escuro assistindo a uma apresentação",
        cta: "Pedir proposta para empresa",
      },
    ],
    faqTitle: "Dúvidas sobre outros eventos",
  },

  consultarData: {
    seo: {
      title: `Consultar data e contato | Recanto Aurora`,
      description: `Consulte a disponibilidade da sua data pelo WhatsApp. Endereço, horário de atendimento e como chegar ao Recanto Aurora em ${business.address.city}.`,
      keyword: `consultar data espaço de eventos ${business.address.city}`,
      ogImage: unsplash("1522673607200-164d1b6ce486"),
      ogImageAlt: "Cadeiras dos noivos decoradas com flores no gramado",
    } satisfies PageSeo,
    hero: {
      eyebrow: "Consultar data",
      title: "Consulte sua data pelo WhatsApp",
      subtitle: "Preencha quatro campos e a mensagem vai pronta. A equipe responde se a data está livre.",
      image: unsplash("1522673607200-164d1b6ce486"),
      imageAlt: "Duas cadeiras brancas decoradas com flores sobre o gramado, à beira de um lago",
    } satisfies PageHero,
    formLabel: "Consultar data",
    contactLabel: "Contato",
    contactTitle: "Fale com a gente",
    addressTitle: "Endereço",
    phoneTitle: "Telefone e WhatsApp",
    emailTitle: "E-mail",
    hoursTitle: "Atendimento",
    whatsappCta: "Conversar no WhatsApp",
  },

  notFound: {
    seo: {
      title: "Página não encontrada | Recanto Aurora",
      description: "A página que você procurou não existe ou mudou de endereço.",
      keyword: "",
      ogImage: unsplash("1513278974582-3e1b4a4fa21e"),
      ogImageAlt: "Salão claro do Recanto Aurora",
    } satisfies PageSeo,
    hero: {
      eyebrow: "Erro 404",
      title: "Esta página não existe",
      subtitle: "O endereço pode ter mudado. Volte ao início ou consulte sua data.",
      image: unsplash("1513278974582-3e1b4a4fa21e"),
      imageAlt: "Salão claro com janelas altas e cortinas brancas",
    } satisfies PageHero,
    homeCta: "Voltar ao início",
  },
};

/** Títulos das seções e chamadas compartilhadas */
export const shared = {
  finalCtaEyebrow: "Consultar data",
  faqLabel: "Dúvidas",
  testimonialsLabel: "Depoimentos",
};
