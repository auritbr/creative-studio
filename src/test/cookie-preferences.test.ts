import { beforeEach, describe, expect, it } from "vitest";
import { canTrack } from "@/lib/consent";
import {
  VERSAO_CONSENTIMENTO,
  lerPreferencias,
  lerRegistro,
  precisaEscolher,
  salvarPreferencias,
  CHAVE_PREFERENCIAS,
} from "@/lib/cookie-preferences";

describe("preferências de cookies", () => {
  beforeEach(() => localStorage.clear());

  it("mantém as categorias opcionais desativadas enquanto não houver escolha", async () => {
    expect(lerPreferencias()).toEqual({ analise: false, marketing: false });
    expect(lerRegistro()).toBeNull();
  });

  it("rejeitar opcionais desativa análise e marketing e registra a escolha versionada", async () => {
    salvarPreferencias({ analise: false, marketing: false });
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
    const registro = lerRegistro();
    expect(registro).toMatchObject({ versao: VERSAO_CONSENTIMENTO, necessarios: true, analise: false, marketing: false });
    expect(Number.isNaN(Date.parse(registro?.data ?? ""))).toBe(false);
  });

  it("salvar preferências ativa somente a categoria autorizada", async () => {
    salvarPreferencias({ analise: true, marketing: false });
    expect(await canTrack("analytics")).toBe(true);
    expect(await canTrack("advertising")).toBe(false);
    expect(lerPreferencias()).toEqual({ analise: true, marketing: false });
  });

  it("aceitar todos autoriza as duas categorias e retirar a autorização volta a bloquear", async () => {
    salvarPreferencias({ analise: true, marketing: true });
    expect(await canTrack("advertising")).toBe(true);
    salvarPreferencias({ analise: true, marketing: false });
    expect(await canTrack("advertising")).toBe(false);
  });

  it("pede nova escolha quando a versão das categorias muda", async () => {
    salvarPreferencias({ analise: true, marketing: true });
    localStorage.setItem(CHAVE_PREFERENCIAS, JSON.stringify({ ...lerRegistro(), versao: VERSAO_CONSENTIMENTO - 1 }));
    expect(await precisaEscolher()).toBe(true);
  });
});
