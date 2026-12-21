import { fotos, type Foto } from "./images";

export const categoriasNoticia = [
  "Institucional",
  "Apresentações",
  "Concertos",
  "Projetos",
  "Oficinas",
  "Eventos",
  "Ações culturais",
  "Parcerias",
] as const;
export type CategoriaNoticia = (typeof categoriasNoticia)[number];

export type Noticia = {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: CategoriaNoticia;
  data: string | null; // AAAA-MM-DD
  capa: Foto;
  conteudo: string[];
  fotos?: Foto[];
  projeto?: string; // slug do projeto relacionado
  exemplo?: boolean; // remove o selo "Exemplo" ao publicar uma notícia real
};

const corpo = [
  "Este é um conteúdo de exemplo, criado apenas para demonstrar a estrutura da página de notícia. Ele não descreve um acontecimento real da Lira Santa Rita de Viçosa.",
  "Ao publicar uma notícia real, substitua o título, o resumo, a data, a fotografia de capa e estes parágrafos pelo texto oficial. O layout foi pensado para leituras longas, com largura confortável e boa hierarquia entre títulos, parágrafos e imagens.",
  "Também é possível incluir uma galeria de fotografias, vincular a notícia a um projeto e definir a categoria para que ela apareça nos filtros da página de notícias.",
];

const modelos: { categoria: CategoriaNoticia; capa: Foto; projeto?: string }[] = [
  { categoria: "Concertos", capa: fotos.concerto },
  { categoria: "Oficinas", capa: fotos.jovens, projeto: "lira-viva" },
  { categoria: "Apresentações", capa: fotos.praca, projeto: "notas-que-educam" },
  { categoria: "Institucional", capa: fotos.acervo },
  { categoria: "Projetos", capa: fotos.ensaio, projeto: "sons-da-tradicao" },
  { categoria: "Eventos", capa: fotos.desfile, projeto: "notas-que-educam" },
  { categoria: "Ações culturais", capa: fotos.plateia },
  { categoria: "Parcerias", capa: fotos.instrumentos },
  { categoria: "Oficinas", capa: fotos.aula, projeto: "lira-viva" },
];

// Notícias de exemplo (sem data e sem fatos inventados). Substitua pelos conteúdos oficiais.
export const noticias: Noticia[] = modelos.map((m, i) => ({
  slug: `noticia-de-exemplo-${i + 1}`,
  titulo: `Espaço reservado para notícia de ${m.categoria.toLowerCase()}`,
  resumo: "Resumo de exemplo: aqui entra uma breve chamada com as principais informações da notícia.",
  categoria: m.categoria,
  data: null,
  capa: m.capa,
  conteudo: corpo,
  fotos: [fotos.partitura, fotos.metais, fotos.saxofones, fotos.regencia, fotos.plateia, fotos.tuba],
  exemplo: true,
  ...(m.projeto ? { projeto: m.projeto } : {}),
}));

export function getNoticia(slug: string): Noticia | undefined {
  return noticias.find((n) => n.slug === slug);
}

export function formatarData(data: string | null): string {
  if (!data) return "Data a definir";
  const d = new Date(`${data}T12:00:00`);
  if (Number.isNaN(d.getTime())) return "Data a definir";
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}
