import { fotos, type Foto } from "./images";

// Conteúdo editável da página inicial.

export type Destino = "/quem-somos" | "/projetos" | "/contato" | "/noticias" | "/galeria";

/** Botão do slide: página do site, projeto ou formulário oficial em nova aba. */
export type BotaoSlide =
  | { rotulo: string; to: Destino }
  | { rotulo: string; projeto: string }
  | { rotulo: string; href: string };

export type SlideInicial = {
  id: string;
  selo: string; // pequena identificação em cápsula
  titulo: string;
  descricao: string;
  botoes: [BotaoSlide, BotaoSlide];
  /** Fotografia demonstrativa: substitua pelo registro oficial quando disponível. */
  foto: Foto;
  /** Enquadramento da fotografia (CSS object-position). */
  posicao?: string;
  /** Título extenso: usa uma escala menor para não ocupar a altura do slide. */
  tituloLongo?: boolean;
  /** Tonalidade da sobreposição e composição artística do slide. */
  tom: "navy" | "bordeaux" | "teal";
  arte: "lira" | "regencia" | "ondas";
};

/** Intervalo da troca automática dos slides, em milissegundos. */
export const intervaloSlides = 7500;

// ------------------------------------------------------------------
// Card de inscrições (logo após o hero). Dados fornecidos pela instituição.
// Para ocultar o card quando o período terminar, mude "ativo" para false.
// Não acrescentar prazo final, vagas ou contagem regressiva sem informação oficial.
// ------------------------------------------------------------------
export type IconeModalidade = "sopro" | "flauta" | "percussao";

const inscricoesAno = "2027";
const inscricoesSemestre = "primeiro semestre";
const inscricoesInicio = "fevereiro";

export const inscricoes = {
  /** Visibilidade do card na página inicial. */
  ativo: true,
  ano: inscricoesAno,
  semestre: inscricoesSemestre,
  previsaoInicio: inscricoesInicio,
  titulo: `Inscrições abertas para ${inscricoesAno}`,
  descricao: `Estão abertas as inscrições para as turmas gratuitas de formação musical do ${inscricoesSemestre} de ${inscricoesAno}, com previsão de início das aulas em ${inscricoesInicio}.`,
  modalidades: [
    {
      icone: "sopro",
      nome: "Instrumentos de Sopro — Novos Músicos",
      faixaEtaria: "A partir de 8 anos",
    },
    { icone: "flauta", nome: "Flauta Doce", faixaEtaria: "De 6 a 12 anos" },
    { icone: "percussao", nome: "Percussão", faixaEtaria: "A partir de 12 anos" },
  ] satisfies { icone: IconeModalidade; nome: string; faixaEtaria: string }[],
  rotuloLocal: "Local das aulas",
  endereco: "Av. Bernardes Filho, nº 42, Lourdes — Viçosa/MG",
  botao: "Fazer inscrição",
  /** Formulário oficial de inscrição (abre em nova aba). */
  link: "https://forms.gle/q9EEbYJVkQ5qUZG88",
};

export const slidesIniciais: SlideInicial[] = [
  {
    id: "institucional",
    selo: "Tradição e patrimônio cultural",
    titulo: "Uma tradição que ecoa pelas ruas de Viçosa.",
    descricao:
      "Reconhecida como Patrimônio Histórico Cultural Imaterial de Viçosa, a Lira Santa Rita mantém a música presente nas celebrações, nas festividades e na memória da comunidade.",
    tituloLongo: true,
    botoes: [
      { rotulo: "Acompanhe nossas notícias", to: "/noticias" },
      { rotulo: "Veja nossa galeria", to: "/galeria" },
    ],
    foto: fotos.praca,
    tom: "navy",
    arte: "lira",
  },
  {
    id: "formacao",
    selo: "Nossa história",
    titulo: "Mais de um século de história, uma vida dedicada à música.",
    descricao:
      "A Lira Santa Rita de Viçosa preserva a tradição das bandas de música, valoriza a cultura e forma gerações de músicos desde o início do século XX.",
    botoes: [
      { rotulo: "Conheça nossa história", to: "/quem-somos" },
      { rotulo: "Conheça nossos projetos", to: "/projetos" },
    ],
    foto: fotos.concerto,
    tom: "teal",
    arte: "regencia",
  },
  {
    id: "comunidade",
    selo: "Formação musical gratuita",
    titulo: "Formando novas gerações por meio da música.",
    descricao:
      "A Lira Santa Rita oferece ensino musical gratuito para crianças, jovens e adultos, com aulas de instrumentos de sopro, flauta doce e percussão, valorizando os talentos locais e a continuidade da tradição musical de Viçosa.",
    botoes: [
      { rotulo: "Fazer inscrição", href: inscricoes.link },
      { rotulo: "Fale conosco", to: "/contato" },
    ],
    foto: fotos.regenciaEnsaio,
    posicao: "70% 40%",
    tom: "bordeaux",
    arte: "ondas",
  },
];

export const secaoSobre = {
  selo: "Sobre nós",
  titulo: "Tradição musical, cultura e compromisso com a comunidade",
  texto:
    "Somos a Associação Musical Lira Santa Rita de Viçosa: uma associação musical sem fins lucrativos, criada para a manutenção da Corporação Musical Lira Santa Rita e de um corpo coral. Também somos uma escola livre de música, com ensino gratuito. Nossas origens remontam ao início do século XX; celebramos os 90 anos em 2012 e o centenário em 2022. Hoje somos Patrimônio Histórico Cultural Imaterial de Viçosa e Ponto de Cultura certificado pelo Ministério da Cultura.",
  itens: [
    {
      titulo: "Quem é",
      descricao:
        "Uma associação musical sem fins lucrativos, criada para manter a Corporação Musical Lira Santa Rita e um corpo coral — e também uma escola livre de música, com ensino gratuito para crianças, jovens e adultos de Viçosa.",
    },
    {
      titulo: "Missão",
      descricao:
        "Preservar a tradição das bandas de música e formar novos músicos, unindo cultura, educação e participação social em torno da música feita em conjunto.",
    },
    {
      titulo: "Compromisso",
      descricao:
        "Ensino gratuito e aberto à comunidade, presença nas celebrações cívicas, culturais e religiosas da cidade e cuidado com a memória de um patrimônio que pertence a Viçosa.",
    },
  ],
  botao: "Conheça nossa história",
};

export const secaoProjetos = {
  selo: "Projetos e iniciativas",
  titulo: "Nossos projetos",
  descricao:
    "Conheça as iniciativas que desenvolvemos para ampliar o acesso à formação musical gratuita, preservar nosso patrimônio histórico e fortalecer a cultura de Viçosa.",
  botao: "Conheça todos os projetos",
};

export const secaoNoticias = {
  selo: "Acontece na Lira",
  titulo: "Últimas notícias",
  descricao:
    "Acompanhe nossas atividades, apresentações musicais, projetos, eventos e os acontecimentos que fazem parte do dia a dia da Lira Santa Rita.",
  botao: "Ver todas as notícias",
};

export const secaoParceiros = {
  selo: "Apoio e realização",
  titulo: "Parceiros que fortalecem nossa atuação",
  descricao:
    "O apoio de parceiros e instituições contribui para a continuidade de nossas atividades de formação musical, preservação do patrimônio e difusão cultural junto à comunidade.",
};

export const secaoTransparencia = {
  selo: "Transparência",
  titulo: "Responsabilidade e compromisso institucional",
  paragrafos: [
    "Mantemos o compromisso com a transparência de nossa atuação e com a gestão responsável dos recursos que contribuem para a continuidade de nossas atividades culturais.",
    "Disponibilizamos documentos institucionais, certificados, reconhecimentos, registros de projetos, relatórios e prestações de contas para consulta pública.",
  ],
  botao: "Acesse nossa transparência",
};

export const ctaInicial = {
  titulo: "Faça parte dessa história",
  descricao:
    "Há mais de um século, a música conecta gerações e fortalece a cultura de Viçosa. Conheça nossos projetos, participe das atividades de formação musical ou contribua para a continuidade da Lira Santa Rita.",
  botoes: {
    projetos: "Conheça nossos projetos",
    apoio: "Apoie a Lira Santa Rita",
    contato: "Fale conosco",
  },
};
