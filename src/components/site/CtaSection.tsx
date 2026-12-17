import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { instrumentos, type Foto, type InstrumentoKey } from "@/content/images";
import { Rings, SoundBars, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, corFundo, tomEscuro, tons, type Tom } from "./ui";

type Layout = "circulo" | "arco" | "aneis";

/**
 * CTA final. Cada página combina um tom, um instrumento e uma composição
 * (círculo, arco ou anéis) para ter uma identidade própria.
 */
export function CtaSection({
  title,
  description,
  children,
  tom = "navy",
  acento = "gold",
  instrumento = "lira",
  layout = "circulo",
  foto,
}: {
  title: string;
  description: string;
  children: ReactNode;
  tom?: Tom;
  acento?: Tom;
  instrumento?: InstrumentoKey;
  layout?: Layout;
  foto?: Foto;
}) {
  const escuro = tomEscuro(tom);
  const img = instrumentos[instrumento];
  const invert = layout === "arco";

  return (
    <section className={cn("relative isolate overflow-hidden", tons[tom])}>
      <StaffLines
        flow
        variant={layout === "aneis" ? "arc" : "wave"}
        className={cn("absolute inset-x-0 top-1/2 -z-10 h-72 w-full -translate-y-1/2", escuro ? "text-paper/15" : "text-navy/15")}
      />
      <Container className="py-20 lg:py-28">
        <div className={cn("grid items-center gap-14 lg:grid-cols-2", invert && "lg:[&>*:first-child]:order-2")}>
          <Reveal>
            <SoundBars className={cn("mb-8 h-10", escuro ? "text-gold" : "text-bordeaux")} count={22} />
            <h2 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl">{title}</h2>
            <p className={cn("mt-6 max-w-xl text-base sm:text-lg", escuro ? "text-paper/80" : "text-navy/80")}>
              {description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">{children}</div>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
            {layout === "circulo" ? (
              <>
                <div className={cn("absolute inset-[6%] rounded-full", corFundo[acento])} />
                {foto ? (
                  <img
                    src={foto.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute top-[4%] right-[2%] size-[38%] rounded-full object-cover ring-4 ring-current/20"
                  />
                ) : null}
                <div className={cn("absolute -bottom-2 -left-2 size-[26%] rounded-full border", escuro ? "border-paper/40" : "border-navy/30")} />
              </>
            ) : null}
            {layout === "arco" ? (
              <>
                <div className={cn("absolute inset-x-[8%] top-[6%] bottom-0 rounded-t-full", corFundo[acento])} />
                {foto ? (
                  <img
                    src={foto.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-x-[16%] top-[14%] bottom-0 h-[86%] w-[68%] rounded-t-full object-cover opacity-90"
                  />
                ) : null}
                <div className={cn("absolute -right-3 bottom-[8%] size-[30%] rounded-full", escuro ? "bg-paper/10" : "bg-navy/10")} />
              </>
            ) : null}
            {layout === "aneis" ? (
              <>
                <Rings className={cn("absolute inset-0 size-full", escuro ? "text-paper/40" : "text-navy/35")} count={5} />
                <div className={cn("absolute inset-[22%] rounded-full", corFundo[acento])} />
                {foto ? (
                  <img
                    src={foto.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute bottom-[2%] left-0 size-[34%] object-cover"
                    style={{ clipPath: "url(#clip-lira)" }}
                  />
                ) : null}
              </>
            ) : null}
            <img
              src={img.src}
              alt=""
              loading="lazy"
              decoding="async"
              className={cn(
                "animate-drift absolute object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.35)]",
                layout === "arco" ? "top-[-4%] right-[-8%] h-[70%] w-[70%]" : "inset-[4%] size-[92%]",
              )}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
