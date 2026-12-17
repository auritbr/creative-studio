import { needsAnswer, readChoice, saveChoices, type Purpose } from "@/lib/consent";

/**
 * Preferências de cookies do visitante. O consentimento em si continua em src/lib/consent.ts
 * (uma resposta por finalidade, lida pelas integrações com canTrack); aqui fica o registro
 * versionado da escolha, usado para pedir uma nova resposta quando as categorias mudarem.
 * Aumente VERSAO_CONSENTIMENTO sempre que categorias ou finalidades mudarem de forma relevante.
 */
export const VERSAO_CONSENTIMENTO = 1;
export const CHAVE_PREFERENCIAS = "lira-cookies";
export const FINALIDADES: Purpose[] = ["analytics", "advertising"];

export type Preferencias = { analise: boolean; marketing: boolean };
export type RegistroDeConsentimento = Preferencias & { versao: number; necessarios: true; data: string };

function sinalDePrivacidade(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  );
}

/** Estado atual de cada categoria opcional: desativada enquanto não houver autorização registrada. */
export function lerPreferencias(): Preferencias {
  return { analise: readChoice("analytics") === "granted", marketing: readChoice("advertising") === "granted" };
}

export function lerRegistro(): RegistroDeConsentimento | null {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_PREFERENCIAS) ?? "null") as RegistroDeConsentimento | null;
    return salvo && typeof salvo === "object" && typeof salvo.versao === "number" ? salvo : null;
  } catch {
    return null;
  }
}

// Cookies opcionais próprios que o site consegue apagar. Cookies de terceiros ficam fora do alcance do site.
const COOKIES_OPCIONAIS = { analise: /^_(ga|gid|gat)/, marketing: /^_(gcl|fbp|fbc)/ } satisfies Record<keyof Preferencias, RegExp>;

function removerCookiesRecusados(p: Preferencias) {
  if (typeof document === "undefined") return;
  const partes = location.hostname.split(".");
  const dominios = ["", ...partes.map((_, i) => partes.slice(i).join(".")).filter((d) => d.includes("."))];
  for (const item of document.cookie.split(";")) {
    const nome = item.split("=")[0]?.trim();
    if (!nome) continue;
    const recusado = (Object.keys(COOKIES_OPCIONAIS) as (keyof Preferencias)[]).some(
      (categoria) => !p[categoria] && COOKIES_OPCIONAIS[categoria].test(nome),
    );
    if (!recusado) continue;
    for (const dominio of dominios) {
      document.cookie = `${nome}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${dominio ? `; domain=.${dominio}` : ""}`;
    }
  }
}

/** Salva a escolha, atualiza as integrações (via consent.ts) e grava o registro versionado. */
export function salvarPreferencias(escolha: Preferencias): Preferencias {
  saveChoices({
    analytics: escolha.analise ? "granted" : "denied",
    advertising: escolha.marketing ? "granted" : "denied",
  });
  const efetiva = lerPreferencias(); // o sinal de privacidade do navegador prevalece sobre o aceite
  const registro: RegistroDeConsentimento = {
    versao: VERSAO_CONSENTIMENTO,
    necessarios: true,
    ...efetiva,
    data: new Date().toISOString(),
  };
  try {
    localStorage.setItem(CHAVE_PREFERENCIAS, JSON.stringify(registro));
  } catch {
    /* sem armazenamento: a escolha vale só nesta visita */
  }
  removerCookiesRecusados(efetiva);
  return efetiva;
}

/** O aviso inicial aparece quando falta resposta, ela venceu ou foi dada em outra versão das categorias. */
export async function precisaEscolher(): Promise<boolean> {
  if (await needsAnswer(FINALIDADES)) return true;
  if (sinalDePrivacidade()) return false;
  const registro = lerRegistro();
  return registro !== null && registro.versao !== VERSAO_CONSENTIMENTO;
}
