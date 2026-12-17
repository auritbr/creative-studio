// ------------------------------------------------------------------
// Acervo institucional (página Transparência).
// Cada categoria vira um card expansível; a quantidade de documentos
// é calculada automaticamente.
// ------------------------------------------------------------------
export const categoriasAcervo = [
  { id: "institucionais", nome: "Documentos oficiais e institucionais" },
  { id: "certificados", nome: "Certificados e reconhecimentos" },
  { id: "portfolios", nome: "Portfólios institucionais" },
  { id: "projetos", nome: "Projetos e planos de trabalho" },
  { id: "relatorios", nome: "Relatórios e prestações de contas" },
] as const;
export type CategoriaAcervo = (typeof categoriasAcervo)[number]["id"];

export type Documento = {
  id: string;
  nome: string;
  categoria: CategoriaAcervo;
  formato: "PDF" | "JPG" | "PNG" | "DOCX" | "XLSX";
  /** Coloque o arquivo em /public/documentos e informe o caminho, ex.: "/documentos/estatuto.pdf". Vazio = sem arquivo (download desativado). */
  url: string;
  tamanho?: string; // ex.: "1,2 MB"
  ano?: number;
  data?: string;
  descricao?: string;
  projeto?: string; // slug do projeto relacionado: o documento também aparece na página do projeto
  exemplo?: boolean; // registro demonstrativo; remova ao publicar o arquivo oficial
};

const exemplo = (id: string, categoria: CategoriaAcervo, nome: string): Documento => ({
  id,
  nome,
  categoria,
  formato: "PDF",
  url: "",
  exemplo: true,
});

// Registros exclusivamente demonstrativos, sem arquivo. Substitua pelos documentos
// oficiais da instituição (informando "url" e, se quiser, "tamanho") e remova "exemplo".
export const documentos: Documento[] = [
  exemplo("estatuto", "institucionais", "Estatuto Social"),
  exemplo("ata-eleicao", "institucionais", "Ata de Eleição da Diretoria"),
  exemplo("cnpj", "institucionais", "Comprovante de Inscrição no CNPJ"),
  exemplo("cert-ponto-cultura", "certificados", "Certificado de Ponto de Cultura"),
  exemplo("cert-reconhecimento", "certificados", "Certificado de Reconhecimento Cultural"),
  exemplo("portfolio-institucional", "portfolios", "Portfólio Institucional"),
  exemplo("portfolio-atividades", "portfolios", "Portfólio de Atividades Musicais e Culturais"),
  exemplo("plano-projeto-1", "projetos", "Plano de Trabalho — Projeto 1"),
  exemplo("plano-projeto-2", "projetos", "Plano de Trabalho — Projeto 2"),
  exemplo("plano-projeto-3", "projetos", "Plano de Trabalho — Projeto 3"),
  exemplo("relatorio-atividades", "relatorios", "Relatório de Atividades"),
  exemplo("relatorio-execucao", "relatorios", "Relatório de Execução do Projeto"),
  exemplo("prestacao-contas", "relatorios", "Prestação de Contas"),
];

export function nomeDaCategoria(id: CategoriaAcervo): string {
  return categoriasAcervo.find((c) => c.id === id)?.nome ?? "";
}
