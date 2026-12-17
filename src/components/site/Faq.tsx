import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type PerguntaFrequente = { pergunta: string; resposta: string };

/** Perguntas frequentes em lista expansível, com abertura e fechamento suaves. */
export function Faq({ itens, className }: { itens: PerguntaFrequente[]; className?: string }) {
  const base = useId();
  const [aberta, setAberta] = useState<number | null>(null);
  return (
    <ul className={cn("space-y-2.5", className)}>
      {itens.map((item, i) => {
        const open = aberta === i;
        return (
          <li
            key={item.pergunta}
            className="border-border bg-paper/90 rounded-[1rem] border shadow-[0_1px_2px_color-mix(in_oklab,var(--navy)_6%,transparent)]"
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${base}-r${i}`}
                onClick={() => setAberta(open ? null : i)}
                className="text-navy flex w-full items-center justify-between gap-4 rounded-[1rem] px-5 py-4 text-left text-[0.9375rem] font-semibold sm:text-base"
              >
                {item.pergunta}
                <span className="border-navy/20 text-navy flex size-7 shrink-0 items-center justify-center rounded-full border">
                  <Plus className={cn("size-4 transition-transform duration-300 motion-reduce:transition-none", open && "rotate-45")} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={`${base}-r${i}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!open}>
                <p className="text-muted-foreground px-5 pb-4 text-[0.9375rem] leading-relaxed">{item.resposta}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
