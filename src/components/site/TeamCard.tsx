import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { Integrante } from "@/content/team";
import { BellFlare, LyreOutline, StaffLines, Strings } from "@/components/music/Shapes";
import { ExampleBadge } from "./ui";

/** Grade dos cards de equipe: largura constante, alinhada à esquerda mesmo com poucos integrantes. */
export const gradeEquipe =
  "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-[repeat(4,minmax(0,17.5rem))] lg:gap-6";

// Tons institucionais alternados no gradiente inferior.
const tons = ["var(--navy)", "var(--bordeaux)", "var(--teal)", "var(--gold-deep)", "var(--graphite)"];

function gradiente(tom: string): CSSProperties {
  const mix = (p: number) => `color-mix(in oklab, ${tom} ${p}%, transparent)`;
  return { background: `linear-gradient(to top, ${mix(96)} 0%, ${mix(84)} 15%, ${mix(38)} 29%, transparent 44%)` };
}

/** Detalhe musical discreto no canto superior do card, longe do rosto. */
function Detalhe({ index }: { index: number }) {
  const cor = "text-paper/55";
  switch (index % 4) {
    case 0:
      return <BellFlare className={cn(cor, "absolute top-2 right-0 h-[24%] rotate-180")} />;
    case 1:
      return <Strings className={cn(cor, "absolute -top-3 right-3 h-[28%]")} />;
    case 2:
      return <LyreOutline className={cn(cor, "absolute top-3 right-3 h-[22%]")} />;
    default:
      return <StaffLines variant="arc" className={cn(cor, "absolute inset-x-0 -top-3 h-[24%] w-full")} />;
  }
}

/** Card fotográfico de integrante: a fotografia ocupa todo o card, com nome e função sobre o gradiente inferior. */
export function TeamCard({ integrante, index = 0 }: { integrante: Integrante; index?: number }) {
  const foto = integrante.foto ?? integrante.ilustracao;
  const tom = tons[index % tons.length] ?? "var(--navy)";
  const funcao = [integrante.funcao, integrante.instrumento].filter(Boolean).join(" · ");
  return (
    <article className="group bg-navy text-paper shadow-soft relative isolate aspect-[4/5] overflow-hidden rounded-[1.25rem]">
      <img
        src={foto.src}
        alt={integrante.foto ? `Fotografia de ${integrante.nome}` : ""}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        style={{ objectPosition: integrante.posicao ?? "50% 25%" }}
      />
      <div className="pointer-events-none absolute inset-0" style={gradiente(tom)} aria-hidden="true" />
      <Detalhe index={index} />
      {integrante.exemplo ? <ExampleBadge className="absolute top-2.5 left-2.5 whitespace-nowrap max-sm:px-2 max-sm:py-0.5 max-sm:text-[0.56rem] max-sm:tracking-[0.08em] sm:top-3 sm:left-3">Espaço reservado</ExampleBadge> : null}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <span className="bg-gold mb-2.5 block h-px w-8" aria-hidden="true" />
        <h3 className="text-base leading-snug font-bold sm:text-[1.0625rem]">{integrante.nome}</h3>
        <p className="text-paper/90 mt-1 text-[0.8125rem] leading-snug sm:text-sm">{funcao}</p>
      </div>
    </article>
  );
}
