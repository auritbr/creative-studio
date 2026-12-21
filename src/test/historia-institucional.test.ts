import { describe, expect, it } from "vitest";
import { historia, marcosPublicos } from "@/content/quemSomos";

describe("reserva para validação histórica", () => {
  it("preserva internamente o registro de 1992, sem apresentá-lo na linha do tempo pública", () => {
    const registro = historia.marcos.find((marco) => marco.periodo === "1992");
    expect(registro).toBeDefined();
    expect(registro?.reservado).toBe(true);
    expect(marcosPublicos.some((marco) => marco.periodo === "1992")).toBe(false);
  });

  it("mantém públicos todos os demais acontecimentos", () => {
    expect(marcosPublicos.map((marco) => marco.periodo)).toEqual([
      "Início do século XX",
      "1926",
      "1953",
      "1966",
      "1978",
      "1999",
      "2012",
      "2022",
      "2025",
      "2026",
    ]);
  });
});
