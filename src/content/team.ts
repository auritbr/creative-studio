import { fotos, type Foto, type InstrumentoKey } from "./images";

// "descricao" é opcional: uma frase curta exibida abaixo do nome da categoria.
export const categoriasEquipe = [
  { id: "direcao", titulo: "Direção institucional", descricao: "" },
  { id: "regencia", titulo: "Regência", descricao: "" },
  { id: "coordenacao", titulo: "Coordenação", descricao: "" },
  { id: "professores", titulo: "Professores e educadores", descricao: "" },
  { id: "administrativo", titulo: "Equipe administrativa", descricao: "" },
  { id: "colaboradores", titulo: "Colaboradores", descricao: "" },
] as const satisfies readonly { id: string; titulo: string; descricao: string }[];
export type CategoriaEquipe = (typeof categoriasEquipe)[number]["id"] | "musicos";

// Naipes editáveis: cada um tem um instrumento em destaque e uma cor complementar.
export const naipes = [
  { id: "madeiras", titulo: "Madeiras", instrumento: "clarinete", cor: "lavender", texto: "Clarinetes, flautas e saxofones dão cor e agilidade às melodias." },
  { id: "metais", titulo: "Metais", instrumento: "trompete", cor: "gold", texto: "Trompetes, trombones, trompas e tubas sustentam o brilho e a força da banda." },
  { id: "percussao", titulo: "Percussão", instrumento: "caixa", cor: "bordeaux", texto: "Caixa, bombo, pratos e acessórios conduzem o pulso do conjunto." },
  { id: "cordas", titulo: "Cordas", instrumento: "violino", cor: "teal", texto: "Espaço reservado para instrumentos de cordas, quando aplicável." },
  { id: "demais", titulo: "Demais instrumentos", instrumento: "lira", cor: "steel", texto: "Espaço reservado para os demais instrumentos do conjunto." },
] as const satisfies readonly {
  id: string;
  titulo: string;
  instrumento: InstrumentoKey;
  cor: "lavender" | "gold" | "bordeaux" | "teal" | "steel";
  texto: string;
}[];
export type NaipeId = (typeof naipes)[number]["id"];

export type Integrante = {
  nome: string;
  funcao: string;
  categoria: CategoriaEquipe;
  naipe?: NaipeId;
  instrumento?: string;
  bio?: string;
  foto?: Foto; // fotografia oficial do integrante
  ilustracao: Foto; // imagem ilustrativa usada enquanto não houver fotografia oficial
  /** Enquadramento da fotografia no card (CSS object-position), ex.: "50% 20%" para subir o rosto. */
  posicao?: string;
  exemplo?: boolean;
};

const vaga = (
  categoria: CategoriaEquipe,
  funcao: string,
  ilustracao: Foto,
  extra: Partial<Integrante> = {},
): Integrante => ({
  nome: "Nome do integrante",
  funcao,
  categoria,
  ilustracao,
  exemplo: true,
  ...extra,
});

// Nenhum nome real foi inventado: os cards abaixo são espaços reservados.
export const equipe: Integrante[] = [
  vaga("direcao", "Presidência", fotos.partitura),
  vaga("direcao", "Vice-presidência", fotos.instrumentos),
  vaga("regencia", "Regente", fotos.regencia),
  vaga("coordenacao", "Coordenação", fotos.tuba),
  vaga("professores", "Professor(a)", fotos.madeiras),
  vaga("professores", "Educador(a) musical", fotos.saxofones),
  vaga("administrativo", "Administração", fotos.acervo),
  vaga("colaboradores", "Colaborador(a)", fotos.percussao),

  vaga("musicos", "Músico(a)", fotos.madeiras, { naipe: "madeiras", instrumento: "Clarinete" }),
  vaga("musicos", "Músico(a)", fotos.saxofones, { naipe: "madeiras", instrumento: "Saxofone" }),
  vaga("musicos", "Músico(a)", fotos.partitura, { naipe: "madeiras", instrumento: "Flauta" }),
  vaga("musicos", "Músico(a)", fotos.metais, { naipe: "metais", instrumento: "Trompete" }),
  vaga("musicos", "Músico(a)", fotos.tuba, { naipe: "metais", instrumento: "Tuba" }),
  vaga("musicos", "Músico(a)", fotos.instrumentos, { naipe: "metais", instrumento: "Trombone" }),
  vaga("musicos", "Músico(a)", fotos.percussao, { naipe: "percussao", instrumento: "Caixa" }),
  vaga("musicos", "Músico(a)", fotos.concerto, { naipe: "percussao", instrumento: "Bombo" }),
  vaga("musicos", "Músico(a)", fotos.ensaio, { naipe: "cordas", instrumento: "Instrumento a informar" }),
  vaga("musicos", "Músico(a)", fotos.partitura, { naipe: "demais", instrumento: "Instrumento a informar" }),
];
