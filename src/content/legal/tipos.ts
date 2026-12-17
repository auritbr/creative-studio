// Estrutura dos documentos legais (Política de Privacidade e Termos de Uso).
export type BlocoLegal =
  | { tipo: "p"; texto: string; forte?: boolean; destaque?: string }
  | { tipo: "lista"; itens: string[] }
  | { tipo: "dados"; itens: { rotulo: string; valor: string }[] }
  | { tipo: "sub"; id: string; numero?: string; titulo: string };

export type SecaoLegal = { id: string; numero: string; titulo: string; blocos: BlocoLegal[] };

export type DocumentoLegal = {
  titulo: string;
  instituicao: string;
  cnpj: string;
  atualizacao: string;
  secoes: SecaoLegal[];
  encerramento: string[];
};
