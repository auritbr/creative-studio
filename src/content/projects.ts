import { fotos, type Foto } from "./images";
import { formatarReais } from "@/lib/projetos";

// ------------------------------------------------------------------
// Projetos institucionais: textos e dados oficiais fornecidos pela instituição.
// Não resumir, reescrever nem acrescentar informações. Cada projeto exibe apenas
// os campos preenchidos; o "slug" define o endereço da página (/projetos/<slug>).
// ------------------------------------------------------------------

/** Tom do indicador de situação (o texto sempre acompanha a cor). */
export type TomSituacao = "aprovado" | "aguardando" | "confirmar" | "captacao";

export type IconeInfo =
  | "situacao"
  | "local"
  | "ano"
  | "instrumento"
  | "programa"
  | "publico"
  | "parceria"
  | "origem"
  | "valor"
  | "captado"
  | "mecanismo";

export type IconeAtividade = "formacao" | "acervo" | "qualificacao" | "intercambio" | "flauta" | "fanfarra" | "oficina" | "vivencia" | "pedagogica" | "institucional";

export type Destino = "/projetos" | "/noticias" | "/contato" | "/quem-somos/transparencia";
/** Botão de CTA: página do site ou a seção "Apoio institucional" da Ação Lira Santa Rita. */
export type BotaoCta = { rotulo: string; to: Destino } | { rotulo: string; apoio: true };

export type InfoProjeto = {
  icone: IconeInfo;
  rotulo: string;
  valor: string;
  /** Exibe o valor como indicador de situação. */
  situacao?: boolean;
  /** Destaque tipográfico moderado (valores financeiros). */
  destaque?: boolean;
};

export type AtividadeProjeto = {
  titulo: string;
  descricao: string;
  /** Informação complementar discreta (ex.: público atendido). */
  publico?: string;
  icone: IconeAtividade;
  /** Fotografia da atividade (ilustrativa até a chegada da oficial). Sem ela, o card usa uma composição gráfica. */
  foto?: Foto;
};

export type Projeto = {
  id: number;
  slug: string;
  /** Nome oficial completo (páginas e cards). */
  nome: string;
  /** Nome reduzido, usado apenas na navegação. */
  nomeCurto: string;
  /** Descrição resumida dos cards. */
  resumo: string;
  /** Descrição do hero da página do projeto. */
  heroDescricao: string;
  situacao: { rotulo: string; tom: TomSituacao };
  local: string;
  /** Composição visual do projeto (formas e cores). */
  variante: 1 | 2 | 3 | 4 | 5;
  /** Fotografia de capa e do hero: imagem institucional de contexto, sem caráter comprobatório. Substitua pela oficial. */
  capa: Foto;
  informacoes: InfoProjeto[];
  apresentacao: { identificacao: string; titulo: string; paragrafos: string[] };
  objetivos: { identificacao: string; titulo: string; itens: string[] };
  atividades?: { identificacao: string; titulo: string; colunas: 2 | 3; itens: AtividadeProjeto[] };
  /** Registros oficiais do projeto. A seção só aparece quando houver fotografias em "fotos". */
  galeria?: { identificacao: string; titulo: string; descricao: string; fotos: Foto[] };
  financeiro?: { valorAprovado?: number; valorAutorizado?: number; valorCaptado?: number };
  acompanhamento?: { identificacao: string; titulo: string; situacao: string; paragrafos: string[] };
  captacao?: { identificacao: string; titulo: string; rotuloValor: string; paragrafos: string[] };
  apoio?: { identificacao: string; titulo: string; paragrafos: string[] };
  cta: { titulo: string; descricao: string; botoes: [BotaoCta, BotaoCta] };
  /** Perguntas frequentes validadas pela instituição. A seção só aparece quando houver itens. */
  faq: { pergunta: string; resposta: string }[];
};

/** Projeto que recebe os botões de apoio e identificador da seção correspondente. */
export const projetoDeApoio = { slug: "acao-lira-santa-rita", secao: "apoio-institucional" } as const;

// Valores financeiros oficiais (em reais). Atualize aqui: informações, cards e percentuais são derivados.
const salvaguardaValorAprovado = 25000;
const acaoValorAutorizado = 286693.25;
const acaoValorCaptado = 0;

export const projetos: Projeto[] = [
  {
    id: 1,
    slug: "lira-viva",
    nome: "Lira Viva: Sinfonia de Tradição, Formação e Inovação em Viçosa",
    nomeCurto: "Lira Viva",
    resumo:
      "Projeto de ações continuadas que integra formação musical gratuita, digitalização do acervo histórico, qualificação dos instrutores e intercâmbio musical.",
    heroDescricao:
      "Formação musical gratuita, preservação da memória, qualificação dos instrutores e intercâmbio cultural para a continuidade da tradição musical da Lira Santa Rita.",
    situacao: { rotulo: "Aprovado pela Funarte", tom: "aprovado" },
    local: "Viçosa/MG",
    variante: 1,
    capa: fotos.aula,
    informacoes: [
      { icone: "situacao", rotulo: "Situação", valor: "Aprovado pela Funarte", situacao: true },
      { icone: "local", rotulo: "Local de realização", valor: "Viçosa/MG" },
      { icone: "ano", rotulo: "Ano de aprovação", valor: "2025" },
      { icone: "instrumento", rotulo: "Instrumento de formalização", valor: "Termo de Execução Cultural nº 03/2025" },
      { icone: "programa", rotulo: "Programa", valor: "2ª edição do Programa Funarte de Apoio a Ações Continuadas — Música" },
    ],
    apresentacao: {
      identificacao: "Sobre o projeto",
      titulo: "Preservando tradições e formando novas gerações",
      paragrafos: [
        "O projeto Lira Viva: Sinfonia de Tradição, Formação e Inovação em Viçosa foi aprovado em 2025 na 2ª edição do Programa Funarte de Apoio a Ações Continuadas, na área de música, com o propósito de fortalecer a atuação da Associação Musical Lira Santa Rita de Viçosa como espaço de formação musical gratuita, preservação do patrimônio cultural e difusão artística.",
        "A iniciativa integra ações educativas, formativas e culturais que contribuem para a continuidade das atividades institucionais, a valorização dos talentos locais e a transmissão dos saberes musicais que fazem parte da trajetória centenária da corporação.",
        "Por meio de quatro eixos de atuação, o projeto conecta tradição e inovação, preservando a memória institucional e ampliando as possibilidades de formação e desenvolvimento musical junto à comunidade.",
      ],
    },
    objetivos: {
      identificacao: "Objetivos",
      titulo: "Formação musical e preservação do patrimônio",
      itens: [
        "Promover o acesso gratuito à formação musical.",
        "Contribuir para a formação de novos músicos.",
        "Preservar e digitalizar o acervo histórico e musical da instituição.",
        "Aprimorar as práticas pedagógicas dos instrutores.",
        "Estimular o intercâmbio de experiências e conhecimentos musicais.",
        "Fortalecer a continuidade da tradição das bandas de música em Viçosa.",
      ],
    },
    atividades: {
      identificacao: "Eixos de atuação",
      titulo: "Quatro eixos de desenvolvimento",
      colunas: 2,
      itens: [
        {
          icone: "formacao",
          foto: fotos.clarinetes, // ilustrativa: trocar pelo registro oficial
          titulo: "Formação musical gratuita",
          descricao:
            "Aulas gratuitas de instrumentos de sopro e percussão destinadas à formação de novos músicos, com disponibilização de instrumentos pela instituição para os participantes das turmas.",
        },
        {
          icone: "acervo",
          foto: fotos.acervo, // ilustrativa: trocar pelo registro oficial
          titulo: "Digitalização do acervo",
          descricao:
            "Preservação digital de partituras, documentos e registros históricos da Lira Santa Rita, contribuindo para a salvaguarda da memória institucional e a ampliação do acesso ao patrimônio musical.",
        },
        {
          icone: "qualificacao",
          foto: fotos.regenciaEnsaio, // ilustrativa: trocar pelo registro oficial
          titulo: "Qualificação dos instrutores",
          descricao:
            "Formação continuada dos responsáveis pelo ensino musical, promovendo o aprimoramento das práticas pedagógicas e a qualidade das atividades educativas oferecidas à comunidade.",
        },
        {
          icone: "intercambio",
          foto: fotos.coreto, // ilustrativa: trocar pelo registro oficial
          titulo: "Intercâmbio musical",
          descricao:
            "Troca de experiências com outras bandas e músicos, ampliando as referências artísticas dos participantes e fortalecendo a transmissão dos saberes e das tradições das bandas de música.",
        },
      ],
    },
    galeria: {
      identificacao: "Galeria",
      titulo: "Lira Viva em imagens",
      descricao:
        "Confira os registros das atividades de formação musical, digitalização do acervo, qualificação dos instrutores e intercâmbios culturais desenvolvidos no âmbito do projeto.",
      fotos: [], // inserir aqui os registros fotográficos oficiais do projeto
    },
    cta: {
      titulo: "Tradição musical que atravessa gerações",
      descricao:
        "Conheça outras iniciativas da Lira Santa Rita e acompanhe o trabalho de formação musical e preservação da memória cultural desenvolvido junto à comunidade.",
      botoes: [
        { rotulo: "Conheça outros projetos", to: "/projetos" },
        { rotulo: "Acompanhe nossas notícias", to: "/noticias" },
      ],
    },
    faq: [],
  },
  {
    id: 2,
    slug: "notas-que-educam",
    nome: "Notas que Educam: Musicalização Infantil e o Reencontro com a Fanfarra Dona Nanete",
    nomeCurto: "Notas que Educam",
    resumo:
      "Iniciativa de formação musical para estudantes do Ensino Fundamental, com atividades de flauta doce e fanfarra que valorizam a memória musical da escola.",
    heroDescricao:
      "Formação musical de estudantes do Ensino Fundamental por meio da flauta doce e da fanfarra, valorizando a memória escolar e a cultura musical de Viçosa.",
    situacao: { rotulo: "A confirmar", tom: "confirmar" },
    local: "Escola Municipal Nossa Senhora de Fátima",
    variante: 2,
    capa: fotos.jovens,
    // A página do projeto não exibe situação: nenhuma foi informada além de "A confirmar" (cards).
    informacoes: [
      { icone: "local", rotulo: "Local de realização", valor: "Escola Municipal Nossa Senhora de Fátima — Viçosa/MG" },
      { icone: "publico", rotulo: "Público-alvo", valor: "Estudantes do 1º ao 9º ano do Ensino Fundamental" },
      { icone: "parceria", rotulo: "Parceria", valor: "Prefeitura Municipal de Viçosa" },
      { icone: "instrumento", rotulo: "Instrumento de formalização", valor: "Termo de Colaboração Cultura nº 01/2025" },
    ],
    apresentacao: {
      identificacao: "Sobre o projeto",
      titulo: "Educação musical e memória escolar",
      paragrafos: [
        "O projeto Notas que Educam: Musicalização Infantil e o Reencontro com a Fanfarra Dona Nanete é desenvolvido na Escola Municipal Nossa Senhora de Fátima, em Viçosa, com o propósito de promover a formação musical de crianças e adolescentes e resgatar a relação histórica da comunidade escolar com a Fanfarra Municipal Dona Nanete, ligada à Lira Santa Rita desde 1999.",
        "Realizadas no contraturno escolar, as atividades são voltadas aos estudantes do 1º ao 9º ano do Ensino Fundamental, proporcionando experiências de aprendizagem musical adequadas às diferentes etapas de formação.",
        "A iniciativa contribui para o desenvolvimento cognitivo, artístico, sensível e social dos estudantes, fortalecendo o trabalho coletivo, a valorização da cultura local e a transmissão da tradição musical entre gerações.",
      ],
    },
    objetivos: {
      identificacao: "Propósito do projeto",
      titulo: "A música como instrumento de formação",
      itens: [
        "Democratizar o acesso à educação musical no ambiente escolar.",
        "Estimular o desenvolvimento artístico, cognitivo e social dos estudantes.",
        "Promover experiências de aprendizagem musical coletiva.",
        "Valorizar a memória da Fanfarra Municipal Dona Nanete.",
        "Aproximar crianças e adolescentes do patrimônio musical de Viçosa.",
        "Incentivar a formação de novos músicos.",
      ],
    },
    atividades: {
      identificacao: "Formação musical",
      titulo: "Diferentes caminhos para aprender música",
      colunas: 2,
      itens: [
        {
          icone: "flauta",
          foto: fotos.oficina, // ilustrativa: trocar pelo registro oficial
          titulo: "Musicalização com flauta doce",
          publico: "Estudantes do 1º ao 5º ano",
          descricao:
            "Atividades de iniciação musical por meio da flauta doce, estimulando a percepção sonora, a expressão artística e o desenvolvimento de conhecimentos musicais.",
        },
        {
          icone: "fanfarra",
          foto: fotos.percussaoGrupo, // ilustrativa: trocar pelo registro oficial
          titulo: "Formação musical na fanfarra",
          publico: "Estudantes do 6º ao 9º ano",
          descricao:
            "Atividades de formação musical coletiva vinculadas à Fanfarra Municipal Dona Nanete, valorizando sua trajetória e sua presença na memória cultural da escola.",
        },
      ],
    },
    galeria: {
      identificacao: "Registros do projeto",
      titulo: "A música no ambiente escolar",
      descricao:
        "Confira os registros das atividades de musicalização, aulas, ensaios e experiências de aprendizagem desenvolvidas junto aos estudantes.",
      fotos: [], // somente registros oficiais e autorizados para divulgação (crianças e adolescentes)
    },
    cta: {
      titulo: "A música também transforma a educação",
      descricao:
        "Conheça outras iniciativas da Lira Santa Rita e saiba como apoiar ações que ampliam as oportunidades de formação musical de crianças e adolescentes.",
      botoes: [
        { rotulo: "Conheça outros projetos", to: "/projetos" },
        { rotulo: "Apoie nossas iniciativas", apoio: true },
      ],
    },
    faq: [],
  },
  {
    id: 3,
    slug: "sons-da-tradicao",
    nome: "Sons da Tradição – Oficinas de Musicalização e Vivência Cultural da Corporação Musical Lira Santa Rita",
    nomeCurto: "Sons da Tradição",
    resumo:
      "Oficinas de musicalização e vivência cultural que aproximam a comunidade da tradição das bandas de música, promovendo a aprendizagem e a transmissão de saberes musicais.",
    heroDescricao:
      "Oficinas de musicalização e vivência cultural que aproximam a comunidade dos saberes, das práticas e da tradição centenária das bandas de música.",
    situacao: { rotulo: "Contemplado pela PNAB", tom: "aprovado" },
    local: "Viçosa/MG",
    variante: 3,
    capa: fotos.ensaio,
    informacoes: [
      { icone: "situacao", rotulo: "Situação", valor: "Contemplado pela PNAB", situacao: true },
      { icone: "local", rotulo: "Local de realização", valor: "Viçosa/MG" },
      { icone: "publico", rotulo: "Público-alvo", valor: "Comunidade" },
      { icone: "programa", rotulo: "Programa", valor: "Política Nacional Aldir Blanc de Fomento à Cultura (PNAB)" },
    ],
    apresentacao: {
      identificacao: "Sobre o projeto",
      titulo: "Aprender música vivenciando a tradição",
      paragrafos: [
        "O projeto Sons da Tradição promove oficinas de musicalização e vivência cultural que aproximam a comunidade da trajetória, dos saberes e das práticas musicais da Corporação Musical Lira Santa Rita.",
        "Contemplada pela Política Nacional Aldir Blanc de Fomento à Cultura (PNAB), no município de Viçosa, a iniciativa proporciona experiências de aprendizagem musical em contato direto com a tradição das bandas de música e com os músicos responsáveis por sua continuidade.",
        "As atividades buscam fortalecer a transmissão dos conhecimentos musicais entre gerações, estimular a participação comunitária e valorizar o patrimônio cultural imaterial que integra a identidade e a memória de Viçosa.",
      ],
    },
    objetivos: {
      identificacao: "Propósito do projeto",
      titulo: "Conhecimento musical e valorização cultural",
      itens: [
        "Ampliar as oportunidades de acesso à formação musical.",
        "Promover experiências práticas e coletivas de musicalização.",
        "Aproximar a comunidade da tradição das bandas de música.",
        "Estimular a transmissão de saberes musicais entre gerações.",
        "Valorizar o patrimônio cultural imaterial de Viçosa.",
        "Fortalecer a integração entre a corporação musical e a comunidade.",
      ],
    },
    atividades: {
      identificacao: "Vivências musicais",
      titulo: "Experiências que conectam música e cultura",
      colunas: 2,
      itens: [
        {
          icone: "oficina",
          foto: fotos.madeiras, // ilustrativa: trocar pelo registro oficial
          titulo: "Oficinas de musicalização",
          descricao:
            "Atividades práticas voltadas ao desenvolvimento de conhecimentos musicais, à percepção sonora e à expressão artística.",
        },
        {
          icone: "vivencia",
          foto: fotos.metais, // ilustrativa: trocar pelo registro oficial
          titulo: "Vivência cultural",
          descricao:
            "Experiências de aprendizagem em contato com os músicos, os saberes e as práticas que mantêm viva a tradição da Corporação Musical Lira Santa Rita.",
        },
      ],
    },
    galeria: {
      identificacao: "Registros do projeto",
      titulo: "Vivências e experiências musicais",
      descricao:
        "Confira os registros das oficinas, dos encontros e das experiências de aprendizagem musical desenvolvidas junto à comunidade.",
      fotos: [], // inserir aqui os registros fotográficos oficiais do projeto
    },
    cta: {
      titulo: "Vivencie a tradição musical da Lira Santa Rita",
      descricao: "Entre em contato para conhecer nossas oficinas, atividades musicais e oportunidades de participação.",
      botoes: [
        { rotulo: "Fale conosco", to: "/contato" },
        { rotulo: "Conheça outros projetos", to: "/projetos" },
      ],
    },
    faq: [],
  },
  {
    id: 4,
    slug: "salvaguarda-do-patrimonio-musical",
    nome: "Ação de Salvaguarda e Transmissão do Patrimônio Musical Imaterial da Corporação Musical Lira Santa Rita, por meio de Estruturação Pedagógica e Digitalização do Acervo Histórico",
    nomeCurto: "Salvaguarda do Patrimônio Musical",
    resumo:
      "Projeto voltado à modernização dos recursos pedagógicos, à digitalização do acervo histórico e ao fortalecimento das atividades culturais e educativas da instituição.",
    heroDescricao:
      "Preservação da memória musical, modernização dos recursos pedagógicos e fortalecimento da estrutura institucional para a continuidade das atividades culturais e educativas.",
    situacao: { rotulo: "Aguardando repasse", tom: "aguardando" },
    local: "Viçosa/MG",
    variante: 4,
    capa: fotos.partitura,
    financeiro: { valorAprovado: salvaguardaValorAprovado },
    informacoes: [
      { icone: "situacao", rotulo: "Situação", valor: "Aguardando repasse", situacao: true },
      { icone: "local", rotulo: "Local de realização", valor: "Viçosa/MG" },
      { icone: "valor", rotulo: "Valor aprovado", valor: formatarReais(salvaguardaValorAprovado), destaque: true },
      { icone: "origem", rotulo: "Origem dos recursos", valor: "Emenda Impositiva nº 002/2025" },
      { icone: "parceria", rotulo: "Parceria", valor: "Prefeitura Municipal de Viçosa" },
      { icone: "instrumento", rotulo: "Instrumento de formalização", valor: "Termo de Execução Cultural nº 004/2026" },
    ],
    apresentacao: {
      identificacao: "Sobre o projeto",
      titulo: "Preservação da memória e fortalecimento da formação musical",
      paragrafos: [
        "O projeto tem como propósito contribuir para a salvaguarda e a transmissão do patrimônio musical imaterial da Corporação Musical Lira Santa Rita, integrando ações de preservação do acervo histórico, estruturação pedagógica e fortalecimento institucional.",
        "A iniciativa prevê a digitalização de partituras históricas e a aquisição de equipamentos pedagógicos, visando à modernização dos recursos utilizados nas atividades de formação musical gratuita e à preservação dos registros que compõem a memória centenária da instituição.",
        "O projeto também contempla o acompanhamento contábil da parceria, contribuindo para a responsabilidade na gestão dos recursos públicos e para o fortalecimento da estrutura administrativa da associação.",
      ],
    },
    objetivos: {
      identificacao: "Propósito do projeto",
      titulo: "Garantir a continuidade do patrimônio musical",
      itens: [
        "Preservar o acervo histórico e musical da Lira Santa Rita.",
        "Digitalizar partituras que integram a memória institucional.",
        "Modernizar os equipamentos e recursos pedagógicos.",
        "Qualificar as atividades culturais e educativas gratuitas.",
        "Fortalecer a estrutura administrativa da instituição.",
        "Contribuir para a transmissão do patrimônio musical às próximas gerações.",
      ],
    },
    // Atividades previstas: sem fotografias, para não sugerir execução já realizada.
    atividades: {
      identificacao: "Planejamento do projeto",
      titulo: "Eixos de atuação",
      colunas: 3,
      itens: [
        {
          icone: "acervo",
          titulo: "Digitalização do acervo histórico",
          descricao:
            "Preservação digital das partituras que integram o acervo musical da instituição, contribuindo para a conservação e a transmissão de sua memória.",
        },
        {
          icone: "pedagogica",
          titulo: "Estruturação pedagógica",
          descricao:
            "Aquisição e modernização de equipamentos pedagógicos destinados ao aprimoramento das atividades de formação musical gratuita.",
        },
        {
          icone: "institucional",
          titulo: "Fortalecimento institucional",
          descricao:
            "Acompanhamento contábil da parceria, contribuindo para a gestão responsável dos recursos e para o cumprimento das obrigações relacionadas à execução do projeto.",
        },
      ],
    },
    acompanhamento: {
      identificacao: "Acompanhamento",
      titulo: "Projeto aprovado, aguardando início da execução",
      situacao: "Aguardando repasse dos recursos",
      paragrafos: [
        `O projeto foi aprovado no valor de ${formatarReais(salvaguardaValorAprovado)}, por meio da Emenda Impositiva nº 002/2025 à Lei Orçamentária do Município de Viçosa, e está formalizado pelo Termo de Execução Cultural nº 004/2026.`,
        "O início da execução está condicionado ao repasse dos recursos previstos na parceria.",
      ],
    },
    cta: {
      titulo: "Acompanhe a preservação do nosso patrimônio musical",
      descricao:
        "Conheça os documentos institucionais e acompanhe as iniciativas destinadas à preservação da memória e à continuidade das atividades da Lira Santa Rita.",
      botoes: [
        { rotulo: "Acesse nossa transparência", to: "/quem-somos/transparencia" },
        { rotulo: "Acompanhe nossas notícias", to: "/noticias" },
      ],
    },
    faq: [],
  },
  {
    id: 5,
    slug: "acao-lira-santa-rita",
    nome: "Ação Lira Santa Rita",
    nomeCurto: "Ação Lira Santa Rita",
    resumo:
      "Projeto aprovado para captação de recursos por meio da Lei de Incentivo à Cultura, destinado ao fortalecimento das atividades culturais, musicais e institucionais da associação.",
    heroDescricao:
      "Iniciativa aprovada para captação de recursos por meio da Lei de Incentivo à Cultura, voltada ao fortalecimento das atividades musicais, culturais e institucionais da Lira Santa Rita.",
    situacao: { rotulo: "Aprovado para captação", tom: "captacao" },
    local: "Viçosa/MG",
    variante: 5,
    capa: fotos.concerto,
    financeiro: { valorAutorizado: acaoValorAutorizado, valorCaptado: acaoValorCaptado },
    informacoes: [
      { icone: "situacao", rotulo: "Situação", valor: "Aprovado para captação", situacao: true },
      { icone: "local", rotulo: "Local", valor: "Viçosa/MG" },
      { icone: "valor", rotulo: "Valor autorizado para captação", valor: formatarReais(acaoValorAutorizado), destaque: true },
      { icone: "captado", rotulo: "Recursos captados", valor: formatarReais(acaoValorCaptado), destaque: true },
      { icone: "mecanismo", rotulo: "Mecanismo de financiamento", valor: "Lei de Incentivo à Cultura" },
    ],
    apresentacao: {
      identificacao: "Sobre o projeto",
      titulo: "Fortalecimento e continuidade das atividades culturais",
      paragrafos: [
        "O projeto Ação Lira Santa Rita foi aprovado para captação de recursos por meio da Lei de Incentivo à Cultura, com o propósito de fortalecer a atuação musical, cultural e institucional da Associação Musical Lira Santa Rita de Viçosa.",
        "A iniciativa representa uma possibilidade de mobilização de recursos para apoiar a continuidade das atividades da instituição, contribuindo para a valorização da cultura musical e a preservação de sua tradição centenária.",
        "Por meio da captação, o projeto busca estabelecer novas possibilidades de apoio e parceria que contribuam para a sustentabilidade da atuação cultural da associação.",
      ],
    },
    objetivos: {
      identificacao: "Propósito do projeto",
      titulo: "Fortalecer a atuação da Lira Santa Rita",
      itens: [
        "Viabilizar recursos para o desenvolvimento das atividades institucionais.",
        "Contribuir para a continuidade da atuação musical e cultural.",
        "Fortalecer a sustentabilidade das iniciativas da associação.",
        "Ampliar as possibilidades de apoio e parceria institucional.",
        "Valorizar e preservar a tradição musical da Lira Santa Rita.",
      ],
    },
    captacao: {
      identificacao: "Captação de recursos",
      titulo: "Projeto aprovado para captação",
      rotuloValor: "Valor autorizado para captação",
      paragrafos: [
        // O primeiro parágrafo acompanha os valores: sem captação, usa o texto oficial fornecido pela instituição.
        `O projeto possui autorização para captar até ${formatarReais(acaoValorAutorizado)} por meio da Lei de Incentivo à Cultura. ${
          acaoValorCaptado > 0
            ? `Até o momento, foram captados ${formatarReais(acaoValorCaptado)}.`
            : "Até o momento, não houve captação de recursos."
        }`,
        "O valor autorizado corresponde ao limite aprovado para captação e não representa recursos financeiros recebidos pela instituição.",
      ],
    },
    apoio: {
      identificacao: "Seja um apoiador",
      titulo: "Invista na continuidade da nossa cultura",
      paragrafos: [
        "A Lira Santa Rita busca estabelecer relações com pessoas físicas, empresas e instituições interessadas em contribuir para a continuidade de sua atuação cultural.",
        "Entre em contato para conhecer as possibilidades de apoio ao projeto e obter informações sobre os mecanismos de incentivo à cultura aplicáveis.",
      ],
    },
    cta: {
      titulo: "Seja parceiro de uma tradição centenária",
      descricao:
        "Contribua para o fortalecimento das atividades culturais da Lira Santa Rita e ajude a preservar o patrimônio musical de Viçosa para as próximas gerações.",
      botoes: [
        { rotulo: "Seja um parceiro", to: "/contato" },
        { rotulo: "Conheça as formas de apoio", apoio: true },
      ],
    },
    faq: [],
  },
];

/** Endereços anteriores (projetos demonstrativos), redirecionados para os projetos oficiais. */
export const slugsAntigos: Record<string, string> = {
  "projeto-1": "lira-viva",
  "projeto-2": "notas-que-educam",
  "projeto-3": "sons-da-tradicao",
};

export function getProjeto(slug: string): Projeto | undefined {
  return projetos.find((p) => p.slug === slug);
}

// Página principal de Projetos.
export const paginaProjetos = {
  hero: {
    identificacao: "Iniciativas",
    titulo: "Projetos",
    descricao:
      "Conheça os projetos da Lira Santa Rita de Viçosa voltados à formação musical gratuita, à preservação do patrimônio cultural e à difusão da música junto à comunidade.",
  },
  apresentacao: {
    identificacao: "Nossos projetos",
    titulo: "Transformando a comunidade por meio da música",
    paragrafos: [
      "Desenvolvemos projetos educativos, artísticos e culturais que ampliam o acesso à música, valorizam os talentos locais e contribuem para a preservação do patrimônio musical de Viçosa.",
      "Cada iniciativa reafirma nosso compromisso com a formação de novos músicos, a transmissão de saberes entre gerações e a continuidade de uma tradição centenária que faz parte da identidade cultural do município.",
    ],
  },
  cta: {
    titulo: "Faça parte das nossas iniciativas",
    descricao:
      "Seja participando de nossas atividades, estabelecendo parcerias ou apoiando nossos projetos, você pode contribuir para a continuidade da formação musical gratuita e da cultura em Viçosa.",
    botoes: [
      { rotulo: "Fale conosco", to: "/contato" },
      { rotulo: "Apoie a Lira Santa Rita", apoio: true },
    ] satisfies [BotaoCta, BotaoCta],
  },
};
