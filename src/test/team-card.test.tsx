import { render, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TeamCard } from "@/components/site/TeamCard";

afterEach(cleanup);

describe("fotografias dos integrantes", () => {
  it("não associa retrato fictício a um nome real, mesmo se houver ilustração cadastrada", () => {
    const { container } = render(
      <TeamCard
        integrante={{
          nome: "Juliana Gomes",
          funcao: "Presidente",
          categoria: "direcao",
          ilustracao: { src: "/retrato-ficticio.png", alt: "Retrato demonstrativo" },
        }}
      />,
    );
    expect(container.querySelector("img")).toBeNull();
  });

  it("usa a fotografia oficial correspondente quando fornecida", () => {
    const { getByRole } = render(
      <TeamCard
        integrante={{
          nome: "Juliana Gomes",
          funcao: "Presidente",
          categoria: "direcao",
          foto: { src: "/juliana-oficial.png", alt: "Juliana Gomes" },
          ilustracao: { src: "/retrato-ficticio.png", alt: "Retrato demonstrativo" },
        }}
      />,
    );
    expect(getByRole("img", { name: "Fotografia de Juliana Gomes" })).toHaveAttribute(
      "src",
      "/juliana-oficial.png",
    );
  });

  it("preserva os retratos das demais categorias demonstrativas", () => {
    const { container } = render(
      <TeamCard
        integrante={{
          nome: "Nome do integrante",
          funcao: "Professor(a)",
          categoria: "professores",
          exemplo: true,
          ilustracao: { src: "/retrato-demonstrativo.png", alt: "Retrato demonstrativo" },
        }}
      />,
    );
    expect(container.querySelector("img")).toHaveAttribute("src", "/retrato-demonstrativo.png");
  });
});
