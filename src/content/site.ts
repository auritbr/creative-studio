// ------------------------------------------------------------------
// Informações institucionais centralizadas.
// Fonte única dos dados oficiais (razão social, CNPJ, endereço, telefone, redes e mapa):
// rodapé, contato, botão do WhatsApp e dados estruturados leem daqui.
// Campos vazios ("") ficam ocultos no site.
// ------------------------------------------------------------------
export const site = {
  nome: "Lira Santa Rita de Viçosa",
  selo: "Ponto de Cultura",
  nomeCompleto: "Ponto de Cultura Lira Santa Rita de Viçosa",
  slogan: "Música, cultura e formação que conectam gerações.",
  descricao:
    "Ponto de Cultura dedicado à música, à formação musical, à valorização da cultura e ao compromisso com a comunidade.",
  // Identificação jurídica exibida no rodapé somente quando preenchida.
  juridico: { razaoSocial: "Associação Lira Santa Rita de Viçosa", cnpj: "20.321.683/0001-96" },
  contato: {
    whatsapp: "5531990783089", // apenas números, com DDI e DDD
    telefone: "(31) 99078-3089",
    email: "", // ainda não informado: o site oculta o e-mail enquanto estiver vazio
    endereco: "Avenida Bernardes Filho, 42 - Lourdes, Viçosa - MG, CEP 36572-016",
    enderecoLinhas: ["Avenida Bernardes Filho, 42 - Lourdes", "Viçosa - MG", "CEP 36572-016"],
    horario: "",
    // Link oficial da localização (botões "Abrir no Google Maps" e card de endereço).
    mapaUrl: "https://maps.app.goo.gl/L9BwGSQzbaJqFw9v5",
    // Incorporação do mapa: pesquisa pelo local que o link oficial acima abre ("Lira Santa Rita").
    mapaEmbedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Lira Santa Rita, Avenida Bernardes Filho, 42 - Lourdes, Viçosa - MG, 36572-016, Brasil") +
      "&z=17&hl=pt-BR&output=embed",
  },
  mensagemWhatsapp: "Olá! Gostaria de saber mais sobre a Lira Santa Rita de Viçosa e suas atividades.",
  redes: [
    { nome: "Instagram", url: "https://www.instagram.com/lira.santarita/" },
    { nome: "Facebook", url: "https://www.facebook.com/lirasantarita.devicosa" },
    { nome: "YouTube", url: "" },
    { nome: "LinkedIn", url: "" },
  ],
};

export const vazio = "A informar";

/** Link do WhatsApp oficial; com `comMensagem`, a conversa abre com a mensagem inicial padrão. */
export function linkWhatsapp(comMensagem = false): string | null {
  const n = site.contato.whatsapp.replace(/\D/g, "");
  if (!n) return null;
  const base = `https://api.whatsapp.com/send/?phone=${n}`;
  return comMensagem ? `${base}&text=${encodeURIComponent(site.mensagemWhatsapp)}` : base;
}

export const areasDeAtuacao = [
  {
    id: "formacao",
    titulo: "Formação musical",
    texto: "Ensino de instrumentos, teoria e prática de conjunto para diferentes idades e níveis.",
  },
  {
    id: "apresentacoes",
    titulo: "Apresentações artísticas",
    texto: "Concertos, retretas e participações em celebrações e eventos da comunidade.",
  },
  {
    id: "projetos",
    titulo: "Projetos culturais",
    texto: "Iniciativas que ampliam o acesso à música e fortalecem a vida cultural.",
  },
  {
    id: "cultura",
    titulo: "Valorização da cultura",
    texto: "Preservação e difusão da tradição das bandas de música e do repertório brasileiro.",
  },
  {
    id: "comunidade",
    titulo: "Ações junto à comunidade",
    texto: "Atividades abertas, encontros e parcerias que aproximam a música das pessoas.",
  },
] as const;

// Linha do tempo: preencha com os marcos oficiais. Nenhuma data foi inventada.
export type Marco = { ano: string; titulo: string; texto: string };
export const linhaDoTempo: Marco[] = [
  { ano: "Ano", titulo: "Fundação", texto: "Espaço reservado para o registro da fundação da Lira." },
  { ano: "Ano", titulo: "Marco histórico", texto: "Espaço reservado para um acontecimento da trajetória." },
  { ano: "Ano", titulo: "Marco histórico", texto: "Espaço reservado para um acontecimento da trajetória." },
  { ano: "Ano", titulo: "Ponto de Cultura", texto: "Espaço reservado para o registro do reconhecimento como Ponto de Cultura." },
  { ano: "Hoje", titulo: "A música continua", texto: "Espaço reservado para a atuação recente da instituição." },
];

// Reconhecimentos institucionais: adicione itens quando houver registros oficiais.
export const reconhecimentos: { titulo: string; ano?: string; descricao?: string }[] = [];

// Parceiros e apoiadores: adicione { nome, logo, url } com os logotipos oficiais.
export type Parceiro = { nome: string; logo: string; url?: string; projetos?: string[] };
export const parceiros: Parceiro[] = [];
