import { describe, expect, it } from "vitest";
import { paginas, totalDePaginas } from "@/lib/pagination";

describe("paginação de notícias", () => {
  it("calcula o total de páginas a partir da quantidade de notícias", () => {
    expect(totalDePaginas(9, 6)).toBe(2);
    expect(totalDePaginas(60, 6)).toBe(10);
    expect(totalDePaginas(0, 6)).toBe(1);
  });

  it("mostra reticências e a última página quando há muitas páginas", () => {
    expect(paginas(1, 10)).toEqual([1, 2, 3, "…", 10]);
    expect(paginas(5, 10)).toEqual([1, "…", 4, 5, 6, "…", 10]);
    expect(paginas(10, 10)).toEqual([1, "…", 8, 9, 10]);
  });

  it("lista todas as páginas quando são poucas", () => {
    expect(paginas(2, 3)).toEqual([1, 2, 3]);
  });
});
