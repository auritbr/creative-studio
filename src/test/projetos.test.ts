import { describe, expect, it } from "vitest";
import { formatarPercentual, formatarReais, percentualCaptado } from "@/lib/projetos";
import { getProjeto, projetos, slugsAntigos } from "@/content/projects";

describe("valores financeiros dos projetos", () => {
  it("formata valores em reais no padrão brasileiro", () => {
    expect(formatarReais(25000)).toBe("R$ 25.000,00");
    expect(formatarReais(286693.25)).toBe("R$ 286.693,25");
    expect(formatarReais(0)).toBe("R$ 0,00");
  });

  it("calcula o percentual captado a partir dos valores", () => {
    expect(percentualCaptado(0, 286693.25)).toBe(0);
    expect(percentualCaptado(143346.625, 286693.25)).toBe(50);
    expect(percentualCaptado(500000, 286693.25)).toBe(100);
    expect(percentualCaptado(10, 0)).toBe(0);
    expect(formatarPercentual(0)).toBe("0%");
    expect(formatarPercentual(12.5)).toBe("12,5%");
  });

  it("mantém os valores oficiais informados pela instituição", () => {
    expect(getProjeto("salvaguarda-do-patrimonio-musical")?.financeiro?.valorAprovado).toBe(25000);
    const acao = getProjeto("acao-lira-santa-rita")?.financeiro;
    expect(acao?.valorAutorizado).toBe(286693.25);
    expect(acao?.valorCaptado).toBe(0);
  });
});

describe("projetos institucionais", () => {
  it("tem os cinco projetos, com as situações oficiais", () => {
    expect(projetos.map((p) => [p.slug, p.situacao.rotulo])).toEqual([
      ["lira-viva", "Aprovado pela Funarte"],
      ["notas-que-educam", "A confirmar"],
      ["sons-da-tradicao", "Contemplado pela PNAB"],
      ["salvaguarda-do-patrimonio-musical", "Aprovado — aguardando repasse"],
      ["acao-lira-santa-rita", "Aprovado para captação"],
    ]);
  });

  it("redireciona os endereços antigos para projetos existentes", () => {
    for (const novo of Object.values(slugsAntigos)) expect(getProjeto(novo)).toBeDefined();
  });
});
