import { fotos, type Foto, type InstrumentoKey } from "./images";
import { site } from "./site";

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
  faq: { pergunta: string; resposta: string }[]; // perguntas frequentes próprias de cada projeto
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

// Perguntas frequentes iniciais de um projeto. Cada projeto recebe a sua própria lista (campo "faq"),
// que pode ser editada, ampliada ou substituída individualmente com as informações oficiais.
// Nenhuma faixa etária, horário, local, valor, vaga ou inscrição foi presumido.
function faqInicial(nome: string): Projeto["faq"] {
  const { telefone, email, enderecoLinhas } = site.contato;
  const canais = [telefone ? `pelo telefone ou WhatsApp ${telefone}` : "", email ? `pelo e-mail ${email}` : ""].filter(Boolean).join(" ou ");
  return [
    {
      pergunta: "Qual é o objetivo do projeto?",
      resposta: `Os objetivos do ${nome} estão reunidos na seção “Objetivos” desta página, atualizada pela instituição à medida que as informações oficiais do projeto são publicadas.`,
    },
    {
      pergunta: "A quem o projeto é destinado?",
      resposta: `As informações sobre os participantes e o público do ${nome} são apresentadas na seção “Público atendido” desta página. Em caso de dúvida, fale com a Lira Santa Rita de Viçosa pelos canais oficiais.`,
    },
    {
      pergunta: "Como posso participar das atividades?",
      resposta: `As formas de participação nas atividades do ${nome} são informadas diretamente pela instituição. Entre em contato ${canais} para receber as orientações.`,
    },
    {
      pergunta: "Onde as atividades são realizadas?",
      resposta: `Os locais das atividades do ${nome} são divulgados pela instituição. A sede da Lira Santa Rita de Viçosa fica na ${enderecoLinhas.slice(0, 2).join(", ")}; confirme o local de cada atividade pelos canais oficiais.`,
    },
    {
      pergunta: "Como posso acompanhar as atividades do projeto?",
      resposta: `Acompanhe as notícias e a galeria de fotos deste site e os perfis oficiais da Lira Santa Rita de Viçosa nas redes sociais, onde são divulgadas as atividades do ${nome}.`,
    },
    {
      pergunta: "Como posso obter mais informações?",
      resposta: `Para saber mais sobre o projeto e suas atividades, entre em contato com a Lira Santa Rita de Viçosa ${canais}.`,
    },
  ];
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
    faq: faqInicial("Projeto 1"),
    atividades: [
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.jovens },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.oficina },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.clarinetes },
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
    faq: faqInicial("Projeto 2"),
    atividades: [
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.metais },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.desfile },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.coreto },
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
    faq: faqInicial("Projeto 3"),
    atividades: [
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.saxofones },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.percussaoGrupo },
      { titulo: "Atividade a definir", texto: reservado, foto: fotos.regenciaEnsaio },
    ],
    galeria: [fotos.ensaio, fotos.saxofones, fotos.percussao, fotos.regencia, fotos.concerto, fotos.plateia],
  },
];

export function getProjeto(slug: string): Projeto | undefined {
  return projetos.find((p) => p.slug === slug);
}
