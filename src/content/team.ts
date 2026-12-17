import { fotos, type Foto, type InstrumentoKey } from "./images";

export const categoriasEquipe = [
  { id: "direcao", titulo: "Direção institucional" },
  { id: "regencia", titulo: "Regência" },
  { id: "coordenacao", titulo: "Coordenação" },
  { id: "professores", titulo: "Professores e educadores" },
  { id: "administrativo", titulo: "Equipe administrativa" },
  { id: "colaboradores", titulo: "Colaboradores" },
] as const;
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

export type FormaCard = "violino" | "lira" | "campana" | "sax" | "tambor" | "clarinete" | "arco";

export type Integrante = {
  nome: string;
  funcao: string;
  categoria: CategoriaEquipe;
  naipe?: NaipeId;
  instrumento?: string;
  bio?: string;
  foto?: Foto; // fotografia oficial do integrante
  ilustracao: Foto; // imagem ilustrativa usada enquanto não houver fotografia oficial
  forma: FormaCard;
  exemplo?: boolean;
};

const vaga = (
  categoria: CategoriaEquipe,
  funcao: string,
  forma: FormaCard,
  ilustracao: Foto,
  extra: Partial<Integrante> = {},
): Integrante => ({
  nome: "Nome do integrante",
  funcao,
  categoria,
  forma,
  ilustracao,
  exemplo: true,
  ...extra,
});

// Nenhum nome real foi inventado: os cards abaixo são espaços reservados.
export const equipe: Integrante[] = [
  vaga("direcao", "Presidência", "lira", fotos.partitura),
  vaga("direcao", "Vice-presidência", "arco", fotos.instrumentos),
  vaga("regencia", "Regente", "violino", fotos.regencia),
  vaga("coordenacao", "Coordenação", "campana", fotos.tuba),
  vaga("professores", "Professor(a)", "clarinete", fotos.madeiras),
  vaga("professores", "Educador(a) musical", "sax", fotos.saxofones),
  vaga("administrativo", "Administração", "arco", fotos.acervo),
  vaga("colaboradores", "Colaborador(a)", "tambor", fotos.percussao),

  vaga("musicos", "Músico(a)", "clarinete", fotos.madeiras, { naipe: "madeiras", instrumento: "Clarinete" }),
  vaga("musicos", "Músico(a)", "sax", fotos.saxofones, { naipe: "madeiras", instrumento: "Saxofone" }),
  vaga("musicos", "Músico(a)", "arco", fotos.partitura, { naipe: "madeiras", instrumento: "Flauta" }),
  vaga("musicos", "Músico(a)", "campana", fotos.metais, { naipe: "metais", instrumento: "Trompete" }),
  vaga("musicos", "Músico(a)", "arco", fotos.tuba, { naipe: "metais", instrumento: "Tuba" }),
  vaga("musicos", "Músico(a)", "campana", fotos.instrumentos, { naipe: "metais", instrumento: "Trombone" }),
  vaga("musicos", "Músico(a)", "tambor", fotos.percussao, { naipe: "percussao", instrumento: "Caixa" }),
  vaga("musicos", "Músico(a)", "tambor", fotos.concerto, { naipe: "percussao", instrumento: "Bombo" }),
  vaga("musicos", "Músico(a)", "violino", fotos.ensaio, { naipe: "cordas", instrumento: "Instrumento a informar" }),
  vaga("musicos", "Músico(a)", "lira", fotos.partitura, { naipe: "demais", instrumento: "Instrumento a informar" }),
];
