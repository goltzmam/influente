import { cities } from "./site-data";

export const companyStories = {
  comunicacao: {
    title: "Conectamos instituições e pessoas.",
    features: [
      { title: "Comunicação pública", text: "Planejamento e execução de projetos de comunicação para o setor público." },
      { title: "Compra de mídia", text: "Agenciamento e compra de mídia para campanhas institucionais." },
      { title: "Eventos institucionais", text: "Realização de eventos que aproximam instituições e seus públicos." },
    ],
  },
  midia: {
    title: "Uma rede presente no cotidiano das cidades.",
    features: cities.map((city) => ({ title: city, text: "Presença em mídia digital" })),
  },
  ads: {
    title: "Encontre os formatos certos para sua campanha.",
    features: [
      { title: "Mídia exterior", text: "Painéis de LED, outdoors e front lights." },
      { title: "Telas indoor", text: "Presença em ambientes internos." },
      { title: "Mídia em movimento", text: "Busdoors e táxis." },
      { title: "Rádio e TV", text: "Espaços para campanhas em rádio e televisão." },
    ],
  },
  producoes: {
    title: "Do planejamento ao último acorde.",
    features: [
      { title: "Planejar", text: "Definir o formato e a estrutura que a experiência pede." },
      { title: "Estruturar", text: "Reunir os equipamentos e preparar a montagem." },
      { title: "Executar", text: "Conduzir a produção e acompanhar cada etapa do evento." },
    ],
  },
  upplin: {
    title: "De descobrir um evento a viver o momento.",
    features: [
      { title: "Descubra", text: "Encontre eventos e compre seus ingressos." },
      { title: "Conecte-se", text: "Conheça pessoas que compartilham os seus interesses." },
      { title: "Viva", text: "Compartilhe os momentos que fizeram a experiência valer a pena." },
    ],
  },
} satisfies Record<string, { title: string; features: { title: string; text: string }[] }>;
