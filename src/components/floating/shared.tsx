import type { CSSProperties, ReactNode } from "react";
import { glass, type GlassVariant } from "@/components/site/ui";

/** Evento que abre o modal de preferências de cookies (e fecha o painel de acessibilidade). */
export const EVENTO_COOKIES = "abrir-cookies";

/** Botão flutuante circular (48px) do canto inferior esquerdo. */
export function botaoFlutuante(posicao: string, variante: GlassVariant = "dark") {
  return glass(variante, "icon", `group fixed left-5 z-[55] size-12 ${posicao}`);
}

/** Sobre o vidro dourado, o ícone passa a ser o azul-marinho institucional. */
export const iconesSobreDourado = { "--g-fg": "var(--navy)" } as CSSProperties;

/** Interruptor em cápsula usado nos painéis de acessibilidade e de cookies. */
export const interruptor =
  "shrink-0 shadow-none data-[state=checked]:bg-gold-deep data-[state=unchecked]:bg-navy/25 focus-visible:ring-navy";

/** Dica discreta exibida ao passar o mouse ou focar o botão pelo teclado. */
export function Dica({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="bg-navy text-paper pointer-events-none absolute top-1/2 left-full ml-2 -translate-y-1/2 rounded-lg px-2.5 py-1 font-sans text-xs font-medium whitespace-nowrap opacity-0 shadow-soft transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}
