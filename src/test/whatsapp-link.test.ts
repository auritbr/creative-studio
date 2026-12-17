import { describe, expect, it } from "vitest";
import { linkWhatsapp } from "@/content/site";

describe("link oficial do WhatsApp", () => {
  it("usa o número oficial da Lira", () => {
    expect(linkWhatsapp()).toBe("https://api.whatsapp.com/send/?phone=5531990783089");
  });

  it("codifica a mensagem inicial na URL", () => {
    const url = new URL(linkWhatsapp(true) ?? "");
    expect(url.searchParams.get("phone")).toBe("5531990783089");
    expect(url.searchParams.get("text")).toBe(
      "Olá! Gostaria de saber mais sobre a Lira Santa Rita de Viçosa e suas atividades.",
    );
    expect(linkWhatsapp(true)).not.toContain(" ");
  });
});
