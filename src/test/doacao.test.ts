import { describe, expect, it } from "vitest";
import { dadosBancariosTexto, dadosDoacao } from "@/content/doacao";

describe("dados oficiais de doação", () => {
  it("mantém a chave Pix (CNPJ) sem formatação e o CNPJ formatado", () => {
    expect(dadosDoacao.cnpj).toBe("20.321.683/0001-96");
    expect(dadosDoacao.pix.chave).toBe("20321683000196");
    expect(dadosDoacao.pix.chave).toBe(dadosDoacao.cnpj.replace(/\D/g, ""));
  });

  it("preserva integralmente o código Pix Copia e Cola", () => {
    expect(dadosDoacao.pix.copiaECola).toBe(
      "00020126360014BR.GOV.BCB.PIX0114203216830001965204000053039865802BR5901N6001C62070503***6304DDFD",
    );
  });

  it("copia os dados bancários em linhas separadas, exatamente como fornecidos", () => {
    expect(dadosBancariosTexto()).toBe(
      [
        "Banco: 461 – Asaas I.P S.A",
        "Agência: 0001",
        "Conta: 7128840-1",
        "Tipo de conta: Conta de Pagamento",
        "Razão Social: ASSOCIACAO MUSICAL LIRA SANTA RITA DE VICOSA MG",
        "CNPJ: 20.321.683/0001-96",
      ].join("\n"),
    );
  });
});
