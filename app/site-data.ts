export const navigation = [
  { href: "#grupo", label: "O Grupo" },
  { href: "#empresas", label: "Nossas Empresas" },
  { href: "#presenca", label: "Nossa Presença" },
];

export const cities = ["Fortaleza", "Caucaia", "Eusébio", "Maracanaú", "Itaitinga"];
export const ledPanels = 21;

export const companies = [
  {
    id: "comunicacao",
    color: "#ffd490",
    cover: "/images/comunicacao-cover.webp",
    name: "Influente Comunicação",
    shortName: "Comunicação",
    category: "Comunicação institucional",
    headline: "Comunicação que transforma grandes projetos em realidade.",
    description: "A Influente Comunicação atua na realização de eventos, no agenciamento e na compra de mídia para campanhas institucionais do setor público. Com experiência na execução de projetos de comunicação, conecta instituições, estratégias e pessoas, consolidando-se como um dos pilares do Grupo Influente.",
    summary: "Estratégia, mídia e eventos para projetos de comunicação institucional.",
    imageAlt: "Auditório iluminado durante um evento institucional",
    cta: "Conheça a Influente Comunicação",
    url: "https://influentecomunicacao.com.br",
  },
  {
    id: "midia",
    color: "#bfb5ff",
    cover: "/images/midia-cover.webp",
    name: "Influente Mídia",
    shortName: "Mídia",
    category: "OOH & DOOH",
    headline: "Sua marca onde a vida acontece.",
    description: `Anunciar e ser visto ficou muito mais fácil com a Influente Mídia. Uma rede de ${ledPanels} painéis de LED estrategicamente posicionados em ${new Intl.ListFormat("pt-BR").format(cities)} conecta marcas às pessoas nos espaços urbanos. Transformamos presença em impacto e visibilidade em oportunidades.`,
    summary: "Uma rede de painéis digitais nos espaços urbanos do Ceará.",
    imageAlt: "Painel digital de grande formato em uma avenida à noite",
    cta: "Explore nossa rede de mídia",
    url: "https://influentemidia.com.br",
  },
  {
    id: "ads",
    color: "#83f9e5",
    cover: "/images/ads-cover.webp",
    name: "Influente Ads",
    shortName: "Ads",
    category: "Adtech & Media Platform",
    headline: "Uma nova forma de anunciar.",
    description: "Tecnologia e inteligência para conectar anunciantes às oportunidades de mídia em todo o Brasil. Anuncie em painéis de LED, telas indoor, outdoors, front lights, busdoors, táxis, rádio e televisão por meio de uma plataforma integrada. Explore os principais pontos de mídia e otimize seus investimentos com os Corredores Influente.",
    summary: "Uma plataforma integrada para descobrir e contratar mídia em todo o Brasil.",
    imageAlt: "Composição abstrata de linhas luminosas que remetem a redes de mídia",
    cta: "Explore a plataforma",
    url: "https://influenteads.com.br",
  },
  {
    id: "producoes",
    color: "#ffab79",
    cover: "/images/producoes-cover.webp",
    name: "Influente Produções",
    shortName: "Produções",
    category: "Eventos & experiências",
    headline: "Da ideia ao extraordinário.",
    description: "Os equipamentos e a estrutura que seu evento precisa, conectados à capacidade de planejar e executar grandes experiências. A Influente Produções transforma ideias em realidade, oferecendo soluções para eventos de diferentes formatos e dimensões. Pensamos, estruturamos e executamos o seu sonho.",
    summary: "Planejamento, estrutura e execução para eventos de diferentes escalas.",
    imageAlt: "Palco de grande porte com equipamentos e iluminação profissional",
    cta: "Transforme seu evento",
    url: "https://influenteproducoes.com.br",
  },
  {
    id: "upplin",
    color: "#ffaefa",
    cover: "/images/upplin-cover.webp",
    name: "UPPLIN",
    shortName: "UPPLIN",
    category: "Social Tech & Entertainment",
    headline: "O mundo acontece aqui.",
    description: "Uma nova maneira de descobrir eventos, comprar ingressos, compartilhar momentos e conectar-se com pessoas que vivem as mesmas experiências que você. Mais que uma plataforma de ingressos. Uma rede social feita para quem vive o entretenimento e a cultura. Descubra. Conecte-se. Viva.",
    summary: "Eventos, ingressos e conexões para quem vive a cultura e o entretenimento.",
    imageAlt: "Público de festival sob iluminação magenta",
    cta: "Conheça a UPPLIN",
    url: "https://upplin.com",
  },
];

export const appStores: { label: string; url: string | null }[] = [
  { label: "Baixar na App Store", url: null },
  { label: "Disponível no Google Play", url: null },
];

export const metrics = [
  { value: companies.length, label: "Empresas conectadas" },
  { value: ledPanels, label: "Painéis de LED" },
  { value: cities.length, label: "Cidades com presença em mídia digital" },
];

export const companyHref = (id: string) => `/empresas/${id}`;
