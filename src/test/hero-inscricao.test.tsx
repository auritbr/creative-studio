import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { inscricoes, slidesIniciais } from "@/content/home";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    className,
  }: {
    to: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

afterEach(cleanup);

describe("inscrição no carrossel", () => {
  it("usa o mesmo formulário oficial do card e abre em nova aba com proteção", () => {
    const slide = slidesIniciais[2];
    if (!slide) throw new Error("Slide de formação ausente");
    const { getByRole } = render(<HeroCarousel slides={[slide]} />);
    const link = getByRole("link", { name: "Fazer inscrição" });
    expect(link).toHaveAttribute("href", inscricoes.link);
    expect(link).toHaveAttribute("href", "https://forms.gle/q9EEbYJVkQ5qUZG88");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
