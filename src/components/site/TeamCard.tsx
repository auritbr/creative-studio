import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { FormaCard, Integrante } from "@/content/team";
import { ExampleBadge, corFundo, type Tom } from "./ui";

const cores: Tom[] = ["lavender", "gold", "teal", "steel", "bordeaux"];

const molduras: Record<FormaCard, { box: string; style?: CSSProperties }> = {
  violino: { box: "inset-x-[14%] inset-y-0", style: { clipPath: "url(#clip-violino)" } },
  lira: { box: "inset-x-[8%] inset-y-0", style: { clipPath: "url(#clip-lira)" } },
  campana: { box: "inset-x-[6%] inset-y-0", style: { clipPath: "url(#clip-campana)" } },
  sax: { box: "inset-x-[8%] inset-y-0", style: { clipPath: "url(#clip-sax)" } },
  tambor: { box: "inset-x-[4%] top-[8%] aspect-square rounded-full" },
  clarinete: { box: "inset-x-[24%] inset-y-0 rounded-full" },
  arco: { box: "inset-x-[8%] top-[6%] bottom-0 rounded-t-full" },
};

/** Traços finos que tornam o instrumento reconhecível sobre a fotografia. */
function Tracos({ forma }: { forma: FormaCard }) {
  const common = {
    viewBox: "0 0 100 125",
    preserveAspectRatio: "none" as const,
    className: "text-paper/80 pointer-events-none absolute inset-0 size-full",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 0.8,
    strokeLinecap: "round" as const,
    "aria-hidden": true,
  };
  switch (forma) {
    case "violino":
      return (
        <svg {...common}>
          <path d="M37 50c-3 3 2 6-1 10s-4 5-2 8M63 50c3 3-2 6 1 10s4 5 2 8" />
          <path d="M47 8v100M49 8v100M51 8v100M53 8v100" opacity="0.45" />
          <path d="M42 84h16" strokeWidth="1.6" />
        </svg>
      );
    case "lira":
      return (
        <svg {...common}>
          <path d="M20 26h60" strokeWidth="1.4" />
          <path d="M34 26v74M42 26v82M50 26v86M58 26v82M66 26v74" opacity="0.5" />
        </svg>
      );
    case "campana":
      return (
        <svg {...common}>
          <circle cx="42" cy="12" r="3" />
          <circle cx="50" cy="12" r="3" />
          <circle cx="58" cy="12" r="3" />
          <path d="M10 106c14 8 66 8 80 0" strokeWidth="1.2" />
          <path d="M18 100c12 6 52 6 64 0" opacity="0.5" />
        </svg>
      );
    case "sax":
      return (
        <svg {...common}>
          <circle cx="16" cy="36" r="2.4" />
          <circle cx="16" cy="48" r="2.4" />
          <circle cx="16" cy="60" r="2.4" />
          <circle cx="16" cy="72" r="2.4" />
          <path d="M78 66c10 2 14 12 10 24" strokeWidth="1.2" />
        </svg>
      );
    case "tambor":
      return (
        <svg {...common} viewBox="0 0 100 125">
          <circle cx="50" cy="56" r="42" strokeDasharray="1.5 9" strokeWidth="2.4" />
          <circle cx="50" cy="56" r="37" opacity="0.6" />
          <path d="M30 110l40-14M70 110L30 96" strokeWidth="1.4" className="text-gold" stroke="currentColor" />
        </svg>
      );
    case "clarinete":
      return (
        <svg {...common}>
          <path d="M26 24h48M26 60h48M26 98h48" opacity="0.7" />
          <circle cx="82" cy="34" r="2" />
          <circle cx="82" cy="44" r="2" />
          <circle cx="82" cy="54" r="2" />
          <circle cx="82" cy="70" r="2" />
          <circle cx="82" cy="80" r="2" />
          <circle cx="82" cy="90" r="2" />
          <path d="M82 28v68" opacity="0.4" />
        </svg>
      );
    case "arco":
      return (
        <svg {...common}>
          <path d="M4 60C4 22 26 2 50 2s46 20 46 58" className="text-gold" stroke="currentColor" />
          <path d="M16 62c0-30 16-46 34-46s34 16 34 46" opacity="0.5" />
        </svg>
      );
  }
}

/** Card de integrante com moldura inspirada em um instrumento musical. */
export function TeamCard({ integrante, index = 0 }: { integrante: Integrante; index?: number }) {
  const m = molduras[integrante.forma];
  const cor = cores[index % cores.length] ?? "lavender";
  const foto = integrante.foto ?? integrante.ilustracao;
  return (
    <article className="group flex h-full flex-col">
      <div className="relative isolate aspect-[4/5]">
        <div
          className={cn(
            "absolute -z-10 transition-transform duration-700 group-hover:scale-105",
            corFundo[cor],
            integrante.forma === "tambor"
              ? "top-0 right-0 size-[46%] rounded-full"
              : integrante.forma === "arco" || integrante.forma === "campana"
                ? "inset-x-0 bottom-0 h-[46%] rounded-t-full"
                : "right-0 bottom-[6%] size-[58%] rounded-full",
          )}
        />
        <div
          className={cn("bg-navy absolute overflow-hidden transition-transform duration-700 group-hover:-translate-y-1.5", m.box)}
          style={m.style}
        >
          <img
            src={foto.src}
            alt={integrante.foto ? `Fotografia de ${integrante.nome}` : ""}
            loading="lazy"
            decoding="async"
            className="size-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="from-navy/70 absolute inset-0 bg-linear-to-t to-transparent" />
          <Tracos forma={integrante.forma} />
        </div>
        {integrante.exemplo ? <ExampleBadge className="absolute top-2 left-0">Espaço reservado</ExampleBadge> : null}
      </div>
      <div className="border-gold mt-6 border-l-2 pl-4">
        <h3 className="text-navy text-[1.0625rem] font-bold">{integrante.nome}</h3>
        <p className="text-muted-foreground mt-1 text-sm">{integrante.funcao}</p>
        {integrante.instrumento ? (
          <p className="text-bordeaux mt-1 text-xs font-semibold tracking-[0.12em] uppercase">{integrante.instrumento}</p>
        ) : null}
        {integrante.bio ? <p className="text-muted-foreground mt-3 text-sm">{integrante.bio}</p> : null}
      </div>
    </article>
  );
}
