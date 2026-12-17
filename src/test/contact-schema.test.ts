import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact.schema";

const valido = {
  nome: "Maria da Silva",
  email: "maria@example.com",
  telefone: "",
  assunto: "Parcerias",
  mensagem: "Gostaria de saber mais sobre as oficinas.",
  consentimento: true,
};

describe("formulário de contato", () => {
  it("aceita uma mensagem completa, com telefone opcional", () => {
    expect(contactSchema.safeParse(valido).success).toBe(true);
  });

  it("recusa o envio sem o consentimento para tratamento dos dados", () => {
    expect(contactSchema.safeParse({ ...valido, consentimento: false }).success).toBe(false);
  });

  it("recusa e-mail inválido e mensagem vazia", () => {
    expect(contactSchema.safeParse({ ...valido, email: "maria" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valido, mensagem: "  " }).success).toBe(false);
  });
});
