// Regras de apresentação dos dados financeiros dos projetos.

/** Valor em reais no padrão brasileiro: 286693.25 → "R$ 286.693,25". */
export function formatarReais(valor: number): string {
  const [inteiro = "0", centavos = "00"] = Math.abs(valor).toFixed(2).split(".");
  const milhares = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${valor < 0 ? "-" : ""}R$ ${milhares},${centavos}`;
}

/** Percentual captado = (valor captado / valor autorizado para captação) × 100, limitado a 0–100. */
export function percentualCaptado(captado: number, autorizado: number): number {
  if (!(autorizado > 0) || !(captado > 0)) return 0;
  return Math.min(100, (captado / autorizado) * 100);
}

/** Percentual para exibição: inteiro quando exato, uma casa decimal nos demais casos ("0%", "12,5%"). */
export function formatarPercentual(p: number): string {
  const arredondado = Math.round(p * 10) / 10;
  return `${Number.isInteger(arredondado) ? arredondado : arredondado.toFixed(1).replace(".", ",")}%`;
}
