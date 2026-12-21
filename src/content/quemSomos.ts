// ------------------------------------------------------------------
// Página Quem Somos: textos oficiais fornecidos pela instituição.
// Não resumir, reescrever nem acrescentar informações. As diferentes
// denominações históricas (Sociedade Musical, Corporação Musical,
// Associação Musical…) fazem parte da trajetória e não devem ser unificadas.
// ------------------------------------------------------------------
import type { Foto } from "./images";

export const heroQuemSomos = {
  identificacao: "Institucional",
  titulo: "Quem Somos",
  descricao:
    "Conheça a trajetória centenária da Lira Santa Rita de Viçosa, sua atuação na formação musical e seu compromisso com a preservação da tradição e do patrimônio cultural de Viçosa.",
};

// Apresentação institucional. "destaque" é o trecho inicial exibido em negrito.
export const apresentacao: {
  identificacao: string;
  titulo: string;
  paragrafos: { destaque?: string; negrito?: string; texto: string }[];
} = {
  identificacao: "Quem somos",
  titulo: "Quem somos",
  paragrafos: [
    {
      texto:
        "Somos uma associação musical sem fins lucrativos, com atuação voltada à defesa de direitos sociais por meio da cultura e da arte. Nossa finalidade principal é a manutenção da Corporação Musical Lira Santa Rita e de um corpo coral. Também somos uma escola livre de música, com ensino gratuito: é assim que a Associação Musical Lira Santa Rita de Viçosa se apresenta — uma instituição feita para manter viva a música de banda e de coro na cidade e, ao mesmo tempo, abrir suas portas para quem quer aprender música.",
    },
    {
      texto:
        "A entidade jurídica atual foi fundada em 22 de novembro de 1953 — mas a sua atuação é muito mais antiga, com uma trajetória que se estende por mais de um século e se integra de forma indissociável à história cultural do Município de Viçosa.",
    },
    {
      texto:
        "A data exata do início de suas atividades é tema de debates entre historiadores locais e integrantes da própria corporação musical, sendo situada, de modo geral, entre os anos de 1917 e 1922. No entanto, a presença e a prática da música de banda em Viçosa podem ser ainda mais antigas, remontando ao final do século XIX. Nesse contexto histórico, destaca-se a figura do memorável maestro José Jacintho Dias de Sant’Anna, conhecido como Juca Jacintho, reconhecido como fundador e primeiro maestro da Lira Santa Rita.",
    },
    {
      negrito: "22 de maio de 1922",
      texto:
        "A primeira menção ao nome Lira Santa ocorre em 1922 e teve por intuito homenagear Santa Rita de Cássia, padroeira de Viçosa, motivo pelo qual se adota como data de início das atividades o dia 22 de maio de 1922, que é justamente o dia da padroeira de Viçosa. Ao longo da história, a instituição também aparece como Sociedade Musical Lira Santa Rita, Corporação Musical Lira Santa Rita e, na certificação como Ponto de Cultura, Lira Instituto Musical e Cultural de Viçosa — denominações da mesma instituição em diferentes momentos.",
    },
    {
      texto:
        "Como escola livre de música, ensinamos música — teórica e prática — gratuitamente, com enfoque no desenvolvimento dos valores e talentos locais, em programas e projetos de cunho sociocultural, educativo e artístico. E, mantendo a Corporação e o corpo coral, levamos essa música à cidade: participamos de eventos comemorativos, culturais, populares, recreativos e religiosos, promovemos atividades de lazer para o público e atendemos às autoridades do município nas programações cívicas, como guardiões da tradição musical de Viçosa.",
    },
    {
      texto:
        "Esse trabalho é reconhecido em lei e pelas instituições de patrimônio: somos de utilidade pública municipal desde 1978 (Lei nº 284/78), Patrimônio Histórico Cultural Imaterial de Viçosa desde 2022 (Lei nº 2.983/2022), integramos o Cadastro das Bandas de Música de Minas Gerais do IEPHA-MG como grupo detentor do bem coletivo das bandas mineiras (2025) e somos Ponto de Cultura certificado pelo Ministério da Cultura (2026).",
    },
    {
      destaque: "Diretoria (mandato iniciado em 04/09/2025):",
      texto:
        "presidente Juliana Gomes; tesoureiro Guilherme Rodrigues da Silva; secretário Ramon dos Santos Clades; Conselho Fiscal: Antônio João de Oliveira, Arlindo de Oliveira Moreira e Janaína Silva de Lima.",
    },
    { destaque: "Regência:", texto: "maestrina Patrícia Matias de Oliveira." },
    {
      texto:
        "Nossa sede fica na Avenida Bernardes Filho, nº 42, bairro Lourdes, em Viçosa/MG — de portas abertas para quem quer aprender música, tocar com a banda ou conhecer de perto um século de história da cidade.",
    },
  ],
};

// Nossa história: linha do tempo com os marcos oficiais.
export type Marco = {
  periodo: string;
  titulo: string;
  texto: string;
  complemento?: { texto: string; negrito: string };
  /** Registro preservado internamente, mas oculto até validação institucional. */
  reservado?: boolean;
};
export const historia: {
  identificacao: string;
  titulo: string;
  descricao: string;
  marcos: Marco[];
} = {
  identificacao: "Nossa história",
  titulo: "Mais de um século de história e música",
  descricao:
    "A trajetória da Lira Santa Rita se entrelaça com a própria história de Viçosa. Das celebrações religiosas do início do século XX às atividades de formação musical dos dias atuais, nossa instituição acompanhou as transformações da cidade, formou gerações de músicos e consolidou sua presença na vida cultural da comunidade.",
  marcos: [
    {
      periodo: "Início do século XX",
      titulo: "As origens",
      texto:
        "As origens da banda remontam às formações musicais ligadas ao maestro José Jacintho Dias de Sant’Anna, o Juca Jacintho. A data de fundação é debatida entre 1917, ano da Banda do Zequinha, e 1922, quando a formação passa a ser conhecida como Lira Santa Rita — referência adotada nas comemorações dos 90 anos (2012) e do centenário (2022).",
      complemento: {
        texto: "Data adotada como início das atividades: 22 de maio de 1922.",
        negrito: "22 de maio de 1922",
      },
    },
    {
      periodo: "1926",
      titulo: "A música nas celebrações da cidade",
      texto:
        "Um dos registros fotográficos mais antigos do acervo apresenta a banda nas festividades do mês de Maria, no distrito de Silvestre, evidenciando sua presença na vida religiosa e cultural de Viçosa.",
    },
    {
      periodo: "1953",
      titulo: "Instalação formal",
      texto:
        "Em 22 de novembro de 1953, é instalada formalmente a Sociedade Musical Lira Santa Rita, com estatuto e diretoria registrados em ata — o marco jurídico da instituição que atravessaria o restante do século. A primeira reunião acontece na Liga Operária Viçosense, tendo como primeiro presidente João Firmino da Silva e como vice-presidente José Sant’Anna.",
    },
    {
      periodo: "1966",
      titulo: "A sede própria",
      texto:
        "Após a compra do lote em 30/08/1966, a Lira inaugura sua sede na Avenida Bernardes Filho, no bairro Lourdes, onde funciona até hoje.",
    },
    {
      periodo: "1978",
      titulo: "Utilidade pública municipal",
      texto:
        "A Lei Municipal nº 284/78, de 5 de dezembro, declara a Lira Santa Rita de utilidade pública. O período também marca o reerguimento da banda, registrado nas atas da instituição.",
    },
    {
      periodo: "1992",
      reservado: true,
      titulo: "Fundação da associação atual",
      texto:
        "Em 23 de maio, é fundada a Associação Musical Lira Santa Rita de Viçosa, entidade jurídica responsável pela manutenção da corporação musical, do corpo coral e pelo desenvolvimento dos projetos institucionais.",
    },
    {
      periodo: "1999",
      titulo: "Formação musical nas escolas",
      texto:
        "A Lira passa a ensaiar a Fanfarra Dona Nanete, aproximando crianças e adolescentes da tradição das bandas de música.",
    },
    {
      periodo: "2012",
      titulo: "Celebração dos 90 anos",
      texto:
        "A banda comemora nove décadas de história com apresentações e homenagens, incluindo o Jubileu de Santa Rita, a homenagem ao maestro Nonô Fontes e a estreia de um novo uniforme.",
    },
    {
      periodo: "2022",
      titulo: "O centenário da Lira Santa Rita",
      texto:
        "A instituição celebra 100 anos de história, recebe menção honrosa da Câmara Municipal e é reconhecida como Patrimônio Histórico Cultural Imaterial de Viçosa pela Lei nº 2.983/2022.",
    },
    {
      periodo: "2025",
      titulo: "Reconhecimento do patrimônio musical mineiro",
      texto:
        "A Corporação Musical Lira Santa Rita passa a integrar o Cadastro das Bandas de Música de Minas Gerais do IEPHA-MG, como grupo detentor do bem coletivo “Saberes e Formas de Expressão das Bandas de Música de Minas Gerais”.",
    },
    {
      periodo: "2026",
      titulo: "Certificação como Ponto de Cultura",
      texto:
        "Em 5 de janeiro, a Lira recebe a certificação como Ponto de Cultura pelo Ministério da Cultura, reconhecimento nacional ao trabalho de formação e difusão cultural desenvolvido em Viçosa.",
    },
  ],
};

/** Somente os marcos validados para a apresentação pública, sem apagar os registros reservados. */
export const marcosPublicos = historia.marcos.filter((marco) => !marco.reservado);

export const missaoVisaoValores = {
  identificacao: "Missão, visão e valores",
  titulo: "Os princípios que orientam nossa atuação",
  descricao:
    "Nossa atuação é guiada pelo compromisso com a formação musical, a preservação do patrimônio cultural e a democratização do acesso à cultura.",
  missao:
    "Preservar e difundir a tradição das bandas de música em Viçosa, formando gratuitamente novos músicos e mantendo a banda presente na vida cultural, cívica e religiosa da comunidade.",
  visao:
    "Ser referência regional na salvaguarda do patrimônio musical imaterial e no ensino de instrumentos de sopro e percussão, para que as próximas gerações de viçosenses cresçam com a música da Lira como parte da sua história.",
  valores: [
    "Acesso gratuito e inclusão",
    "Respeito à tradição e à memória",
    "Formação e aprendizado contínuo",
    "Compromisso com a comunidade",
    "Trabalho em conjunto",
    "Transparência na gestão dos recursos públicos",
  ],
};

// Reconhecimentos institucionais. "icone" escolhe o desenho exibido ao lado do registro.
export type Reconhecimento = {
  titulo: string;
  descricao: string;
  ano: string;
  icone: "lei" | "mencao" | "patrimonio" | "cadastro" | "certificado";
};
export const reconhecimentos: {
  identificacao: string;
  titulo: string;
  descricao: string;
  itens: Reconhecimento[];
} = {
  identificacao: "Reconhecimentos",
  titulo: "Uma trajetória reconhecida e valorizada",
  descricao:
    "Ao longo de nossa história, recebemos reconhecimentos municipais, estaduais e nacionais que reafirmam a importância da Lira Santa Rita para a preservação do patrimônio musical, a formação de novos músicos e a valorização da cultura.",
  itens: [
    {
      titulo: "Utilidade pública municipal",
      descricao: "Lei de Viçosa nº 284/78, de 5 de dezembro de 1978.",
      ano: "1978",
      icone: "lei",
    },
    {
      titulo: "Menção honrosa da Câmara Municipal de Viçosa",
      descricao: "Menção honrosa no centenário da banda — sessão solene de 29 de junho de 2022.",
      ano: "2022",
      icone: "mencao",
    },
    {
      titulo: "Patrimônio Histórico Cultural Imaterial do Município de Viçosa",
      descricao: "Lei nº 2.983/2022, de 3 de outubro de 2022.",
      ano: "2022",
      icone: "patrimonio",
    },
    {
      titulo: "Cadastro das Bandas de Música de Minas Gerais (IEPHA-MG)",
      descricao:
        "Grupo detentor do bem coletivo das bandas mineiras — Deliberação CONEP nº 06/2025, de 22 de novembro de 2025.",
      ano: "2025",
      icone: "cadastro",
    },
    {
      titulo: "Ponto de Cultura certificado pelo Ministério da Cultura",
      descricao: "Política Nacional Cultura Viva — 5 de janeiro de 2026, ID 307843.",
      ano: "2026",
      icone: "certificado",
    },
  ],
};

// Galeria da página Quem Somos.
// "fotos" tem quatro posições para as fotografias oficiais. Para preencher uma posição:
//   1. coloque o arquivo em src/assets e importe-o aqui (ex.: import foto1 from "@/assets/historia-1.webp");
//   2. troque "null" por { src: foto1, alt: "descrição da fotografia" };
//   3. opcionais: "legenda" (texto exibido abaixo, somente se fornecido pela instituição) e
//      "inteira: true" para mostrar a fotografia sem nenhum recorte (recomendado para registros históricos).
// Enquanto a posição estiver "null", o site mostra um espaço neutro identificado, sem imagem fictícia.
export type FotoHistorica = Foto & { legenda?: string; inteira?: boolean };
export const galeriaQuemSomos: {
  identificacao: string;
  titulo: string;
  descricao: string;
  fotos: [FotoHistorica | null, FotoHistorica | null, FotoHistorica | null, FotoHistorica | null];
  areas: { titulo: string; texto: string }[];
} = {
  identificacao: "Galeria",
  titulo: "Um século de música em imagens",
  descricao:
    "Dos registros históricos das celebrações religiosas às apresentações, ensaios e atividades de formação musical dos dias atuais, nosso acervo fotográfico preserva momentos que fazem parte da história da Lira Santa Rita e da memória cultural de Viçosa.",
  fotos: [null, null, null, null],
  // Áreas temáticas do acervo (não estão vinculadas às fotografias acima).
  areas: [
    { titulo: "História", texto: "Fotos antigas da banda, da sede e das festas da cidade." },
    {
      titulo: "Apresentações",
      texto:
        "Semana Santa, festas das paróquias, Semana do Fazendeiro, encontros de bandas e concertos.",
    },
    {
      titulo: "Formação",
      texto:
        "Aulas gratuitas, turmas de flauta doce, sopro e percussão e formaturas de novos músicos.",
    },
    {
      titulo: "Lira Viva: Sinfonia de Tradição, Formação e Inovação em Viçosa",
      texto: "Aula inaugural, digitalização do acervo, intercâmbios e ações do projeto.",
    },
  ],
};

export const ctaQuemSomos = {
  titulo: "Nossa história continua sendo escrita",
  descricao:
    "Conheça os projetos e as atividades que mantêm viva nossa tradição musical e levam a música a novas gerações.",
};
