import { fotos, type Foto } from "./images";

// Conteúdo editável da página inicial.

export type Destino = "/quem-somos" | "/projetos" | "/contato" | "/noticias" | "/galeria";

export type SlideInicial = {
  id: string;
  selo: string; // pequena identificação em cápsula
  titulo: string;
  descricao: string;
  botoes: [{ rotulo: string; to: Destino }, { rotulo: string; to: Destino }];
  /** Fotografia demonstrativa: substitua pelo registro oficial quando disponível. */
  foto: Foto;
  /** Enquadramento da fotografia (CSS object-position). */
  posicao?: string;
  /** Tonalidade da sobreposição e composição artística do slide. */
  tom: "navy" | "bordeaux" | "teal";
  arte: "lira" | "regencia" | "ondas";
};

/** Intervalo da troca automática dos slides, em milissegundos. */
export const intervaloSlides = 7500;

export const slidesIniciais: SlideInicial[] = [
  {
    id: "institucional",
    selo: "Lira Santa Rita de Viçosa",
    titulo: "Música, cultura e tradição que conectam gerações.",
    descricao:
      "Conheça a trajetória da Lira Santa Rita de Viçosa e seu trabalho na valorização da música, na formação musical e no fortalecimento dos vínculos com a comunidade.",
    botoes: [
      { rotulo: "Conheça nossa história", to: "/quem-somos" },
      { rotulo: "Conheça nossos projetos", to: "/projetos" },
    ],
    foto: fotos.concerto,
    tom: "navy",
    arte: "lira",
  },
  {
    id: "formacao",
    selo: "Formação musical",
    titulo: "A música como caminho de aprendizado e transformação.",
    descricao:
      "Por meio de experiências musicais, atividades formativas e práticas coletivas, a Lira Santa Rita de Viçosa valoriza o aprendizado e a participação na cultura.",
    botoes: [
      { rotulo: "Conheça nossos projetos", to: "/projetos" },
      { rotulo: "Fale conosco", to: "/contato" },
    ],
    foto: fotos.regenciaEnsaio,
    posicao: "70% 40%",
    tom: "teal",
    arte: "regencia",
  },
  {
    id: "comunidade",
    selo: "Cultura e comunidade",
    titulo: "Uma história construída por meio da música.",
    descricao:
      "Acompanhe as apresentações, os projetos e as atividades culturais que fazem parte da trajetória da Lira Santa Rita de Viçosa.",
    botoes: [
      { rotulo: "Acompanhe nossas notícias", to: "/noticias" },
      { rotulo: "Veja nossa galeria", to: "/galeria" },
    ],
    foto: fotos.praca,
    tom: "bordeaux",
    arte: "ondas",
  },
];

export const secaoProjetos = {
  selo: "Projetos",
  titulo: "Nossos projetos",
  descricao:
    "Conheça as iniciativas da Lira Santa Rita de Viçosa que unem música, cultura, educação, formação musical e fortalecimento comunitário.",
};

export const secaoNoticias = {
  selo: "Notícias",
  titulo: "Últimas notícias",
  descricao:
    "Acompanhe novidades, ações, projetos, apresentações e acontecimentos recentes da Lira Santa Rita de Viçosa.",
};

export const secaoParceiros = {
  selo: "Parceiros",
  titulo: "Apoio e realização",
  descricao:
    "A Lira Santa Rita de Viçosa realiza suas ações com o apoio de parceiros, instituições e iniciativas de incentivo à música, à cultura e ao desenvolvimento comunitário.",
};

export const secaoTransparencia = {
  selo: "Transparência",
  titulo: "Transparência e compromisso institucional",
  descricao:
    "A Lira Santa Rita de Viçosa mantém documentos, certificados, reconhecimentos, portfólios e registros organizados para fortalecer a confiança com a comunidade, parceiros e apoiadores.",
  botao: "Acessar transparência",
};
