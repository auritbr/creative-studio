import type { ReactNode } from "react";
import type { Foto } from "@/content/images";
import { Eyebrow, SoundWave, StaffLines } from "@/components/music/Shapes";
import { cn } from "@/lib/utils";
import { Container } from "./ui";

/** Hero das páginas internas: fotografia em largura total, sobreposição escura e título à esquerda. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
  decor,
  waveClass = "text-paper",
  titleClassName = "text-5xl sm:text-6xl lg:text-7xl",
  wide = false,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  image?: Foto;
  children?: ReactNode;
  decor?: ReactNode;
  waveClass?: string;
  /** Escala do título; páginas com nomes extensos informam uma escala menor. */
  titleClassName?: string;
  /** Bloco de texto mais largo, para títulos extensos. */
  wide?: boolean;
}) {
  return (
    <section className="bg-navy-deep text-paper relative isolate flex min-h-[72vh] items-end overflow-hidden lg:min-h-[75vh]">
      {image ? (
        <img
          src={image.src}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      ) : null}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in oklab, var(--navy-deep) 96%, transparent) 0%, color-mix(in oklab, var(--navy-deep) 82%, transparent) 42%, color-mix(in oklab, var(--navy-deep) 30%, transparent) 100%), linear-gradient(0deg, color-mix(in oklab, var(--navy-deep) 70%, transparent), transparent 55%)",
        }}
      />
      <StaffLines flow className="text-gold/35 absolute inset-x-0 bottom-6 -z-10 h-56 w-full" />
      {decor}
      <Container className="relative pt-40 pb-28 lg:pb-32">
        <div className={cn("animate-page-in", wide ? "max-w-4xl" : "max-w-3xl")}>
          {eyebrow ? <Eyebrow className="text-gold mb-6">{eyebrow}</Eyebrow> : null}
          <h1 className={cn("font-extrabold text-balance", titleClassName)}>{title}</h1>
          {description ? (
            <div className="text-paper/85 mt-7 max-w-2xl space-y-4 text-base sm:text-lg">{description}</div>
          ) : null}
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </Container>
      <SoundWave className={`absolute inset-x-0 -bottom-px ${waveClass}`} />
    </section>
  );
}
