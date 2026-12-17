import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Rings, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, corFundo, type Tom } from "./ui";

type Layout = "circulo" | "arco" | "aneis";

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
const corForma: Record<Tom, string> = { ...corFundo, navy: "bg-steel", graphite: "bg-steel", offwhite: "bg-paper" };

/**
 * CTA final, compacto e contínuo com o rodapé (mesma cor de fundo).
 * Cada página mantém as suas cores (tom e acento) e a sua composição
 * (círculo, arco ou anéis) nas formas discretas das laterais.
 */
export function CtaSection({
  title,
  description,
  children,
  tom = "navy",
  acento = "gold",
  layout = "circulo",
}: {
  title: string;
  description: string;
  children: ReactNode;
  tom?: Tom;
  acento?: Tom;
  layout?: Layout;
}) {
  return (
    <section className="bg-navy-deep text-paper pt-10 sm:pt-12">
      <Container>
        <div className="border-paper/15 relative isolate overflow-hidden rounded-t-[2rem] border border-b-0 px-6 py-12 text-center sm:px-10 lg:py-14">
          <StaffLines
            variant={layout === "aneis" ? "arc" : "wave"}
            className="text-paper/10 absolute inset-x-0 top-1/2 -z-10 h-44 w-full -translate-y-1/2"
          />
          {layout === "circulo" ? (
            <>
              <div className={cn("absolute -bottom-24 -left-16 -z-10 size-60 rounded-full opacity-25", corForma[acento])} />
              <div className="border-paper/20 absolute bottom-8 left-32 -z-10 hidden size-16 rounded-full border sm:block" />
              <div className={cn("absolute -top-20 -right-14 -z-10 size-52 rounded-full opacity-20", corForma[tom])} />
            </>
          ) : null}
          {layout === "arco" ? (
            <>
              <div className={cn("absolute bottom-0 -left-10 -z-10 h-52 w-44 rounded-t-full opacity-25", corForma[acento])} />
              <div className={cn("absolute -right-8 bottom-0 -z-10 h-40 w-36 rounded-t-full opacity-25", corForma[tom])} />
              <div className="border-paper/20 absolute top-8 right-28 -z-10 hidden size-14 rounded-full border sm:block" />
            </>
          ) : null}
          {layout === "aneis" ? (
            <>
              <Rings className={cn("absolute -bottom-24 -left-20 -z-10 size-72 opacity-45", corTexto[acento])} count={5} />
              <div className={cn("absolute -top-16 -right-12 -z-10 size-48 rounded-full opacity-20", corForma[tom])} />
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
