export const categoriasDocumento = [
  "Documentos institucionais",
  "Certificados",
  "Reconhecimentos",
  "Portfólios",
  "Projetos",
  "Prestações de contas",
  "Relatórios",
  "Outros documentos",
] as const;
export type CategoriaDocumento = (typeof categoriasDocumento)[number];

export type Documento = {
  id: string;
  nome: string;
  categoria: CategoriaDocumento;
  ano?: number;
  data?: string;
  descricao?: string;
  formato: "PDF" | "JPG" | "PNG" | "DOCX" | "XLSX";
  url: string; // coloque o arquivo em /public/documentos e informe o caminho, ex.: "/documentos/estatuto.pdf"
  projeto?: string; // slug do projeto relacionado
};

// Nenhum documento foi inventado. Adicione aqui os arquivos oficiais da instituição.
export const documentos: Documento[] = [];
