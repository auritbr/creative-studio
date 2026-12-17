/** Itens de uma paginação numérica: primeira, última, vizinhas da atual e reticências. */
export function paginas(atual: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const base = atual <= 2 ? [1, 2, 3] : atual >= total - 1 ? [total - 2, total - 1, total] : [atual - 1, atual, atual + 1];
  const nums = Array.from(new Set([1, ...base, total])).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  let prev = 0;
  for (const n of nums) {
    if (n - prev === 2) out.push(n - 1);
    else if (n - prev > 2) out.push("…");
    out.push(n);
    prev = n;
  }
  return out;
}

export function totalDePaginas(itens: number, porPagina: number): number {
  return Math.max(1, Math.ceil(itens / porPagina));
}
