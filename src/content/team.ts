import { retratos, type Foto } from "./images";

// Categorias da equipe. Só aparecem na página as categorias que possuem integrantes cadastrados:
// Categorias sem integrantes não criam grupos na página.
export const categoriasEquipe = [
  {
    id: "direcao",
    rotulo: "Diretoria",
    titulo: "Diretoria institucional",
    descricao:
      "Responsáveis pela direção institucional, administração, planejamento e acompanhamento das atividades desenvolvidas pela Lira Santa Rita de Viçosa.",
  },
  {
    id: "conselho",
    rotulo: "Conselho Fiscal",
    titulo: "Conselho Fiscal",
    descricao:
      "Responsáveis pela fiscalização e pelo acompanhamento da gestão administrativa, financeira e patrimonial da instituição.",
  },
  {
    id: "regencia",
    rotulo: "Regência",
    titulo: "Regência e direção musical",
    descricao:
      "Profissionais responsáveis pela orientação artística, pela condução dos ensaios e apresentações e pelo desenvolvimento musical dos integrantes da Lira Santa Rita de Viçosa.",
  },
  {
    id: "coordenacao",
    rotulo: "Coordenação",
    titulo: "Coordenação e gestão",
    descricao:
      "Pessoas responsáveis pela direção institucional, administração, planejamento, produção, organização e desenvolvimento das ações da Lira Santa Rita de Viçosa.",
  },
  {
    id: "professores",
    rotulo: "Formação musical",
    titulo: "Professores e educadores",
    descricao:
      "Profissionais que contribuem para o desenvolvimento de conhecimentos, habilidades e experiências musicais por meio de atividades de ensino, orientação e formação.",
  },
  {
    id: "musicos",
    rotulo: "Música",
    titulo: "Nossos músicos",
    descricao:
      "Integrantes que dão vida à identidade musical da Lira Santa Rita de Viçosa por meio dos ensaios, apresentações, experiências coletivas e práticas musicais.",
  },
  {
    id: "administrativo",
    rotulo: "Administração",
    titulo: "Equipe administrativa",
    descricao:
      "Pessoas que contribuem para a organização dos processos institucionais, o acompanhamento das atividades e o suporte às demandas administrativas da instituição.",
  },
  {
    id: "colaboradores",
    rotulo: "Colaboração",
    titulo: "Colaboradores",
    descricao:
      "Pessoas que contribuem com diferentes conhecimentos, experiências e atividades para o desenvolvimento das ações culturais, musicais e institucionais.",
  },
] as const satisfies readonly { id: string; rotulo: string; titulo: string; descricao: string }[];

// Hero, apresentação (logo após o hero) e CTA final da página Equipe: textos oficiais.
export const heroEquipe = {
  identificacao: "Quem Somos",
  titulo: "Equipe",
  descricao:
    "Conheça as pessoas que dedicam seus conhecimentos, experiências e talentos ao desenvolvimento das atividades musicais, culturais e institucionais da Lira Santa Rita de Viçosa.",
};
export const apresentacaoEquipe = {
  selo: "Equipe",
  titulo: "Quem faz a Lira Santa Rita acontecer",
  paragrafos: [
    "Cada projeto, oficina, apresentação musical e ação comunitária é resultado do trabalho de pessoas que compartilham o compromisso com a música, a cultura e a formação humana.",
    "Com diferentes experiências e áreas de atuação, nossa equipe reúne profissionais da gestão cultural, educação musical, regência, produção artística, comunicação e organização institucional, contribuindo coletivamente para o desenvolvimento e a continuidade das atividades da Lira Santa Rita de Viçosa.",
  ],
};
export const ctaEquipe = {
  titulo: "Conheça o trabalho que construímos juntos",
  descricao:
    "Conheça nossa trajetória e os projetos que transformam o trabalho coletivo da nossa equipe em ações de formação musical, promoção da cultura e fortalecimento da comunidade.",
};
export type CategoriaEquipe = (typeof categoriasEquipe)[number]["id"];

export type Integrante = {
  nome: string;
  funcao: string;
  categoria: CategoriaEquipe;
  instrumento?: string;
  bio?: string;
  foto?: Foto; // fotografia oficial do integrante
  ilustracao?: Foto; // apenas para integrantes demonstrativos, nunca associada a nomes reais
  /** Enquadramento da fotografia no card (CSS object-position), ex.: "50% 20%" para subir o rosto. */
  posicao?: string;
  exemplo?: boolean;
};

const vaga = (
  categoria: CategoriaEquipe,
  funcao: string,
  retrato: number,
  extra: Partial<Integrante> = {},
): Integrante => ({
  nome: "Nome do integrante",
  funcao,
  categoria,
  ilustracao: retratos[retrato] ?? { src: "", alt: "" },
  exemplo: true,
  ...extra,
});

// Mandato iniciado em 04/09/2025. Nomes reais usam somente a foto oficial correspondente;
// sem arquivo oficial, o card mantém uma apresentação gráfica neutra.
export const equipe: Integrante[] = [
  { nome: "Juliana Gomes", funcao: "Presidente", categoria: "direcao" },
  { nome: "Guilherme Rodrigues da Silva", funcao: "Tesoureiro", categoria: "direcao" },
  { nome: "Ramon dos Santos Clades", funcao: "Secretário", categoria: "direcao" },
  { nome: "Antônio João de Oliveira", funcao: "Conselheiro Fiscal", categoria: "conselho" },
  { nome: "Arlindo de Oliveira Moreira", funcao: "Conselheiro Fiscal", categoria: "conselho" },
  { nome: "Janaína Silva de Lima", funcao: "Conselheira Fiscal", categoria: "conselho" },
  { nome: "Patrícia Matias de Oliveira", funcao: "Maestrina", categoria: "regencia" },
  vaga("coordenacao", "Coordenação", 3),
  vaga("professores", "Professor(a)", 4),
  vaga("professores", "Educador(a) musical", 5),
  vaga("administrativo", "Administração", 6),
  vaga("colaboradores", "Colaborador(a)", 7),
];
