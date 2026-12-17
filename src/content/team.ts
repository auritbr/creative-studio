import { retratos, type Foto } from "./images";

// Categorias da equipe. Só aparecem na página as categorias que possuem integrantes cadastrados:
// "conselho" e "musicos" ficam prontas para uso, mas não criam grupos enquanto estiverem vazias.
export const categoriasEquipe = [
  {
    id: "direcao",
    rotulo: "Diretoria",
    titulo: "Diretoria institucional",
    descricao:
      "Responsáveis pela condução institucional, pelo planejamento estratégico e pelo acompanhamento das ações desenvolvidas pela Lira Santa Rita de Viçosa.",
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

// Apresentação exibida logo após o hero da página Equipe.
export const apresentacaoEquipe = {
  selo: "Equipe",
  titulo: "Quem faz a Lira Santa Rita acontecer",
  paragrafos: [
    "Por trás de cada projeto, oficina, apresentação musical e ação comunitária existe uma equipe que reúne diferentes saberes e atua de forma colaborativa na construção das atividades da Lira Santa Rita de Viçosa.",
    "Gestão cultural, educação musical, regência, produção artística, música, comunicação e organização institucional se encontram em um trabalho coletivo voltado à formação, à valorização da cultura e à comunidade.",
  ],
};
export type CategoriaEquipe = (typeof categoriasEquipe)[number]["id"];

export type Integrante = {
  nome: string;
  funcao: string;
  categoria: CategoriaEquipe;
  instrumento?: string;
  bio?: string;
  foto?: Foto; // fotografia oficial do integrante
  ilustracao: Foto; // retrato demonstrativo usado enquanto não houver fotografia oficial
  /** Enquadramento da fotografia no card (CSS object-position), ex.: "50% 20%" para subir o rosto. */
  posicao?: string;
  exemplo?: boolean;
};

const vaga = (categoria: CategoriaEquipe, funcao: string, retrato: number, extra: Partial<Integrante> = {}): Integrante => ({
  nome: "Nome do integrante",
  funcao,
  categoria,
  ilustracao: retratos[retrato] ?? { src: "", alt: "" },
  exemplo: true,
  ...extra,
});

// Nenhum nome real foi inventado. As fotografias são retratos fictícios, apenas para demonstração:
// antes da publicação, preencha "nome", "funcao" e "foto" com os dados oficiais de cada integrante.
export const equipe: Integrante[] = [
  vaga("direcao", "Presidência", 0),
  vaga("direcao", "Vice-presidência", 1),
  vaga("regencia", "Regente", 2),
  vaga("coordenacao", "Coordenação", 3),
  vaga("professores", "Professor(a)", 4),
  vaga("professores", "Educador(a) musical", 5),
  vaga("administrativo", "Administração", 6),
  vaga("colaboradores", "Colaborador(a)", 7),
];
