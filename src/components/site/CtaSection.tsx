import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BatonSweep, BellFlare, Frequencies, HornCoil, LyreOutline, OrchestraDots, Strings, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, type Tom } from "./ui";

type Layout = "lira" | "regencia" | "campana" | "orquestra" | "cordas";

const corTexto: Record<Tom, string> = {
  navy: "text-steel",
  graphite: "text-steel",
  bordeaux: "text-bordeaux",
  teal: "text-teal",
  lavender: "text-lavender",
  steel: "text-steel",
  gold: "text-gold",
  offwhite: "text-paper",
  paper: "text-paper",
};
const pentagrama = { lira: "wave", regencia: "rise", campana: "arc", orquestra: "arc", cordas: "wave" } as const;

/**
 * CTA final, compacto e contínuo com o rodapé (mesma cor de fundo).
 * Cada página mantém as suas cores (tom e acento) e uma composição própria de
 * desenhos de linha nas laterais: lira, regência, campânula, orquestra ou cordas.
 */
export function CtaSection({
  title,
  description,
  children,
  tom = "navy",
  acento = "gold",
  layout = "lira",
}: {
  title: string;
  description: string;
  children: ReactNode;
  tom?: Tom;
  acento?: Tom;
  layout?: Layout;
}) {
  const c1 = corTexto[acento];
  const c2 = corTexto[tom];
  return (
    <section className="bg-navy-deep text-paper pt-10 sm:pt-12">
      <Container>
        <div className="border-paper/15 relative isolate overflow-hidden rounded-t-[2rem] border border-b-0 px-6 py-12 text-center sm:px-10 lg:py-14">
          <StaffLines
            variant={pentagrama[layout]}
            className="text-paper/10 absolute inset-x-0 top-1/2 -z-10 h-44 w-full -translate-y-1/2"
          />
          {layout === "lira" ? (
            <>
              <LyreOutline className={cn("absolute -bottom-12 -left-10 -z-10 h-[125%] opacity-25 sm:left-6 sm:opacity-45", c1)} />
              <Frequencies className={cn("absolute right-8 bottom-6 -z-10 hidden h-24 opacity-40 sm:block", c2)} />
            </>
          ) : null}
          {layout === "regencia" ? (
            <>
              <BatonSweep className={cn("absolute top-1/2 -right-24 -z-10 h-[88%] -translate-y-1/2 opacity-25 sm:-right-10 sm:opacity-45", c1)} />
              <Strings className={cn("absolute -top-8 -left-10 -z-10 hidden h-[125%] opacity-30 sm:block", c2)} />
            </>
          ) : null}
          {layout === "campana" ? (
            <>
              <BellFlare className={cn("absolute inset-y-0 -left-24 -z-10 h-full opacity-25 sm:left-0 sm:opacity-45", c1)} />
              <HornCoil className={cn("absolute -right-20 -bottom-24 -z-10 hidden size-80 opacity-35 sm:block", c2)} />
            </>
          ) : null}
          {layout === "orquestra" ? (
            <>
              <OrchestraDots className={cn("absolute -bottom-3 -left-24 -z-10 w-80 opacity-20 sm:-left-12 sm:opacity-35", c1)} />
              <BellFlare className={cn("absolute inset-y-0 right-0 -z-10 hidden h-full -scale-x-100 opacity-40 sm:block", c2)} />
            </>
          ) : null}
          {layout === "cordas" ? (
            <>
              <Strings className={cn("absolute -top-8 -left-16 -z-10 h-[125%] opacity-25 sm:-left-4 sm:opacity-45", c1)} />
              <BatonSweep className={cn("absolute -right-12 -bottom-6 -z-10 hidden h-[62%] opacity-35 sm:block", c2)} />
            </>
          ) : null}

          <Reveal className="mx-auto max-w-3xl">
            <h2 className="text-2xl leading-tight font-extrabold sm:text-3xl lg:text-4xl">{title}</h2>
            <p className="text-paper/75 mx-auto mt-4 max-w-2xl text-base sm:text-lg">{description}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
