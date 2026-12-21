import { fotos, marca } from "./images";

// ------------------------------------------------------------------
// Página de doação: textos e dados oficiais fornecidos pela instituição.
// Todos os dados financeiros ficam aqui; os componentes apenas os exibem e copiam.
// Não alterar, abreviar nem "corrigir" os valores. Antes de publicar, a instituição
// deve conferir chave Pix, código Copia e Cola, conta bancária e QR Code.
// ------------------------------------------------------------------

export const dadosDoacao = {
  /** Nome público do beneficiário. */
  beneficiario: "Associação Musical Lira Santa Rita de Viçosa",
  /** Razão social como consta na conta bancária. */
  razaoSocialBancaria: "ASSOCIACAO MUSICAL LIRA SANTA RITA DE VICOSA MG",
  cnpj: "20.321.683/0001-96",
  pix: {
    tipoChave: "CNPJ",
    /** Chave copiada para o aplicativo do banco (sem caracteres de formatação). */
    chave: "20321683000196",
    /** Código Pix Copia e Cola: copiado integralmente, sem qualquer alteração. */
    copiaECola: "00020126360014BR.GOV.BCB.PIX0114203216830001965204000053039865802BR5901N6001C62070503***6304DDFD",
    /** Imagem oficial do QR Code Pix. Sem ela (null), a área do QR Code não é exibida. */
    qrCode: marca.qrPix as { src: string; alt: string } | null,
  },
  banco: {
    banco: "461 – Asaas I.P S.A",
    agencia: "0001",
    conta: "7128840-1",
    tipoConta: "Conta de Pagamento",
  },
} as const;

/** Texto copiado pelo botão "Copiar dados bancários" (uma informação por linha). */
export function dadosBancariosTexto(): string {
  const { banco, razaoSocialBancaria, cnpj } = dadosDoacao;
  return [
    `Banco: ${banco.banco}`,
    `Agência: ${banco.agencia}`,
    `Conta: ${banco.conta}`,
    `Tipo de conta: ${banco.tipoConta}`,
    `Razão Social: ${razaoSocialBancaria}`,
    `CNPJ: ${cnpj}`,
  ].join("\n");
}

export type IconeDestino = "formacao" | "instrumentos" | "sede" | "materiais" | "uniformes" | "projetos";

export const paginaDoacao = {
  seo: {
    titulo: "Doações",
    descricao:
      "Apoie a formação musical gratuita e a preservação do patrimônio cultural de Viçosa. Conheça as formas de doação e apoio à Lira Santa Rita.",
  },
  hero: {
    identificacao: "Apoie a Lira",
    titulo: "Doações",
    descricao:
      "Apoie a Lira Santa Rita de Viçosa e contribua para a continuidade da formação musical gratuita, a preservação do patrimônio cultural e a valorização de uma tradição que atravessa gerações.",
    foto: fotos.saxofones,
  },
  apresentacao: {
    identificacao: "Apoie a Lira Santa Rita",
    titulo: "Sua contribuição mantém nossa tradição viva",
    paragrafos: [
      "A Associação Musical Lira Santa Rita de Viçosa é uma instituição sem fins lucrativos que promove a formação musical gratuita de crianças, jovens e adultos, preservando uma tradição que atravessa gerações e integra o patrimônio cultural de Viçosa.",
      "Ao apoiar a Lira Santa Rita, você contribui para a continuidade de nossas atividades, a democratização do acesso à música, a formação de novos músicos e a preservação da nossa corporação musical centenária.",
      "Cada contribuição ajuda a ampliar as oportunidades de acesso à cultura e a garantir que essa história continue fazendo parte da vida da comunidade.",
    ],
  },
  destinacao: {
    identificacao: "Impacto da sua contribuição",
    titulo: "O que sua doação ajuda a realizar",
    descricao:
      "Sua contribuição fortalece nossas atividades musicais, educativas e culturais, apoiando diretamente a manutenção e o desenvolvimento da instituição.",
    itens: [
      {
        icone: "formacao",
        titulo: "Formação musical gratuita",
        descricao: "Continuidade das aulas e atividades de formação musical para crianças, jovens e adultos.",
      },
      {
        icone: "instrumentos",
        titulo: "Instrumentos musicais",
        descricao: "Aquisição, manutenção e conservação dos instrumentos utilizados nas atividades.",
      },
      {
        icone: "sede",
        titulo: "Manutenção da sede",
        descricao: "Conservação e melhoria do espaço onde acontecem nossas aulas, ensaios e atividades.",
      },
      {
        icone: "materiais",
        titulo: "Materiais pedagógicos",
        descricao: "Aquisição de partituras, materiais didáticos e recursos necessários à formação musical.",
      },
      {
        icone: "uniformes",
        titulo: "Uniformes e apresentações",
        descricao: "Manutenção dos uniformes e apoio à realização das apresentações musicais.",
      },
      {
        icone: "projetos",
        titulo: "Projetos culturais",
        descricao: "Desenvolvimento de iniciativas como o projeto Lira Viva: Sinfonia de Tradição, Formação e Inovação em Viçosa.",
      },
    ] satisfies { icone: IconeDestino; titulo: string; descricao: string }[],
  },
  doacoes: {
    /** Identificador da seção (âncora /doacao#doacoes). */
    secao: "doacoes",
    identificacao: "Faça sua contribuição",
    titulo: "Escolha como contribuir",
    descricao:
      "Sua doação, independentemente do valor, contribui para a continuidade de nossas atividades e para a preservação do patrimônio musical de Viçosa.",
    pix: {
      titulo: "Doação via Pix",
      descricao: "Uma forma simples e prática de contribuir.",
      orientacaoQr: "Abra o aplicativo do seu banco e escaneie o QR Code.",
      rotuloChave: "Chave Pix — CNPJ",
      botaoChave: "Copiar chave Pix",
      confirmacaoChave: "Chave Pix copiada!",
      rotuloCopiaECola: "Pix Copia e Cola",
      botaoCopiaECola: "Copiar código Pix",
      confirmacaoCopiaECola: "Código Pix copiado!",
      orientacaoCopiaECola: "Copie o código e utilize a opção Pix Copia e Cola no aplicativo do seu banco.",
      rotuloBeneficiario: "Beneficiário",
      orientacaoBeneficiario: "Antes de confirmar a doação, confira os dados do beneficiário no aplicativo do seu banco.",
    },
    transferencia: {
      titulo: "Transferência bancária",
      descricao: "Utilize os dados bancários da instituição para realizar sua contribuição.",
      botao: "Copiar dados bancários",
      confirmacao: "Dados bancários copiados!",
      orientacao: "Confira os dados do beneficiário antes de confirmar a transferência.",
    },
    erroCopia: "Não foi possível copiar automaticamente. Selecione o texto abaixo e copie manualmente, ou tente de novo.",
  },
  parcerias: {
    identificacao: "Outras formas de apoio",
    titulo: "Seja um parceiro da Lira Santa Rita",
    paragrafos: [
      "Pessoas físicas e empresas também podem contribuir para o desenvolvimento de nossas atividades por meio de parcerias institucionais, patrocínios e mecanismos de incentivo à cultura, conforme as modalidades disponíveis.",
      "Ao apoiar a Lira Santa Rita, você fortalece a formação musical, a preservação do patrimônio cultural e o desenvolvimento de iniciativas que beneficiam a comunidade.",
      "Entre em contato conosco para conhecer as possibilidades de parceria e apoio institucional.",
    ],
    botao: "Seja um parceiro",
    foto: fotos.coreto,
  },
  transparencia: {
    identificacao: "Compromisso institucional",
    titulo: "Transparência e responsabilidade",
    paragrafos: [
      "Valorizamos a confiança de cada pessoa, empresa e instituição que contribui para a continuidade do nosso trabalho.",
      "Em nossa página de transparência, disponibilizamos documentos institucionais, registros de projetos, relatórios e prestações de contas que permitem conhecer e acompanhar nossa atuação.",
    ],
    botao: "Acesse nossa transparência",
  },
  cta: {
    titulo: "Faça parte dessa história",
    descricao:
      "Ajude a preservar mais de um século de tradição musical e a levar novas oportunidades de formação e acesso à cultura às próximas gerações.",
    botaoDoacao: "Faça uma doação",
    botaoContato: "Fale conosco",
  },
};
