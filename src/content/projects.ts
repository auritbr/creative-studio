import { fotos, type Foto, type InstrumentoKey } from "./images";

// Projetos institucionais. Altere nome, textos e imagens livremente:
// o "slug" define o endereço da página (/projetos/<slug>).
export type Projeto = {
  slug: string;
  nome: string;
  resumo: string;
  variante: 1 | 2 | 3;
  instrumento: InstrumentoKey;
  capa: Foto;
  sobre: { titulo: string; texto: string }[];
  objetivos: string[];
  atividades: { titulo: string; texto: string; foto: Foto }[];
  publico: string;
  indicadores: { rotulo: string; valor: string }[]; // preencha "valor" com dados oficiais
  informacoes: { rotulo: string; valor: string }[];
  galeria: Foto[];
};

const reservado = "Texto a ser fornecido pela instituição.";

function base(n: 1 | 2 | 3): Pick<Projeto, "sobre" | "objetivos" | "publico" | "indicadores" | "informacoes"> {
  return {
    sobre: [
      { titulo: "Apresentação", texto: `Espaço reservado para a apresentação do Projeto ${n}. ${reservado}` },
      { titulo: "Contextualização", texto: `Espaço reservado para o contexto em que o projeto se insere. ${reservado}` },
      { titulo: "Justificativa", texto: `Espaço reservado para a justificativa do projeto. ${reservado}` },
      { titulo: "Finalidade", texto: `Espaço reservado para a finalidade do projeto. ${reservado}` },
    ],
    objetivos: [
      "Objetivo a ser informado pela instituição.",
      "Objetivo a ser informado pela instituição.",
      "Objetivo a ser informado pela instituição.",
      "Objetivo a ser informado pela instituição.",
    ],
    publico: "Espaço reservado para a descrição dos participantes e do público beneficiado pelo projeto.",
    indicadores: [
      { rotulo: "Participantes", valor: "" },
      { rotulo: "Atividades realizadas", valor: "" },
      { rotulo: "Período de execução", valor: "" },
    ],
    informacoes: [
      { rotulo: "Situação", valor: "" },
      { rotulo: "Local", valor: "" },
    ],
  };
}

export const projetos: Projeto[] = [
  {
    slug: "projeto-1",
    nome: "Projeto 1",
    resumo: "Espaço reservado para a descrição resumida do primeiro projeto institucional da Lira.",
    variante: 1,
    instrumento: "violino",
    capa: fotos.aula,
    ...base(1),
    atividades: [
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.jovens },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.partitura },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.madeiras },
    ],
    galeria: [fotos.aula, fotos.jovens, fotos.partitura, fotos.madeiras, fotos.ensaio, fotos.instrumentos],
  },
  {
    slug: "projeto-2",
    nome: "Projeto 2",
    resumo: "Espaço reservado para a descrição resumida do segundo projeto institucional da Lira.",
    variante: 2,
    instrumento: "trompete",
    capa: fotos.praca,
    ...base(2),
    atividades: [
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.metais },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.desfile },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.tuba },
    ],
    galeria: [fotos.praca, fotos.metais, fotos.desfile, fotos.tuba, fotos.plateia, fotos.concerto],
  },
  {
    slug: "projeto-3",
    nome: "Projeto 3",
    resumo: "Espaço reservado para a descrição resumida do terceiro projeto institucional da Lira.",
    variante: 3,
    instrumento: "lira",
    capa: fotos.ensaio,
    ...base(3),
    atividades: [
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.saxofones },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.percussao },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.regencia },
    ],
    galeria: [fotos.ensaio, fotos.saxofones, fotos.percussao, fotos.regencia, fotos.concerto, fotos.plateia],
  },
];

export function getProjeto(slug: string): Projeto | undefined {
  return projetos.find((p) => p.slug === slug);
}
