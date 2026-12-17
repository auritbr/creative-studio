// ------------------------------------------------------------------
// Informações institucionais centralizadas.
// Campos vazios ("") aparecem como "A informar" na página de contato e ficam
// ocultos no rodapé — preencha
// com os dados oficiais da Lira Santa Rita de Viçosa.
// ------------------------------------------------------------------
export const site = {
  nome: "Lira Santa Rita de Viçosa",
  selo: "Ponto de Cultura",
  nomeCompleto: "Ponto de Cultura Lira Santa Rita de Viçosa",
  slogan: "Música, cultura e formação que conectam gerações.",
  descricao:
    "Ponto de Cultura dedicado à música, à formação musical, à valorização da cultura e ao compromisso com a comunidade.",
  // Identificação jurídica exibida no rodapé somente quando preenchida.
  juridico: { razaoSocial: "", cnpj: "" },
  contato: {
    whatsapp: "", // apenas números, com DDI e DDD. Ex.: 5531999999999
    telefone: "",
    email: "",
    endereco: "",
    horario: "",
    mapaEmbedUrl: "", // URL de incorporação do mapa (iframe)
  },
  mensagemWhatsapp: "Olá! Gostaria de saber mais sobre a Lira Santa Rita de Viçosa e suas atividades.",
  redes: [
    { nome: "Instagram", url: "" },
    { nome: "Facebook", url: "" },
    { nome: "YouTube", url: "" },
    { nome: "LinkedIn", url: "" },
  ],
};

export const vazio = "A informar";

export function linkWhatsapp(): string | null {
  const n = site.contato.whatsapp.replace(/\D/g, "");
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(site.mensagemWhatsapp)}`;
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
