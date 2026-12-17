import { retratos, type Foto } from "./images";

// "descricao" é opcional: uma frase curta exibida abaixo do nome da categoria.
export const categoriasEquipe = [
  { id: "direcao", titulo: "Direção institucional", descricao: "" },
  { id: "regencia", titulo: "Regência", descricao: "" },
  { id: "coordenacao", titulo: "Coordenação", descricao: "" },
  { id: "professores", titulo: "Professores e educadores", descricao: "" },
  { id: "administrativo", titulo: "Equipe administrativa", descricao: "" },
  { id: "colaboradores", titulo: "Colaboradores", descricao: "" },
] as const satisfies readonly { id: string; titulo: string; descricao: string }[];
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
