import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { instrumentos } from "@/content/images";
import type { Projeto } from "@/content/projects";
import { Rings, SoundBars, StaffLines } from "@/components/music/Shapes";
import { glass } from "./ui";

/** Composição visual própria de cada projeto: violino, campânula ou lira. */
export function ProjectArt({ projeto, className }: { projeto: Projeto; className?: string }) {
  const inst = instrumentos[projeto.instrumento];
  const foto = (
    <img src={projeto.capa.src} alt={projeto.capa.alt} loading="lazy" decoding="async" className="size-full object-cover" />
  );
  return (
    <div className={cn("relative isolate", className)}>
      {projeto.variante === 1 ? (
        <>
          <div className="bg-lavender absolute top-[4%] right-0 -z-10 size-[62%] rounded-full" />
          <div className="border-navy/25 absolute bottom-[6%] left-0 -z-10 size-[34%] rounded-full border" />
          <StaffLines className="text-navy/25 absolute inset-x-[-8%] top-[30%] -z-10 h-[40%] w-[116%]" />
          <div className="absolute inset-y-0 left-[12%] w-[62%]" style={{ clipPath: "url(#clip-violino)" }}>
            {foto}
          </div>
          <img
            src={inst.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="animate-drift absolute -right-[4%] bottom-0 h-[62%] w-auto object-contain drop-shadow-2xl"
          />
        </>
      ) : null}
      {projeto.variante === 2 ? (
        <>
          <div className="bg-gold absolute inset-x-[6%] top-[10%] bottom-0 -z-10 rounded-t-full" />
          <Rings className="text-bordeaux/50 absolute -top-[4%] -left-[6%] -z-10 size-[46%]" count={4} />
          <div className="absolute inset-x-[14%] top-[20%] bottom-0 overflow-hidden rounded-t-full">{foto}</div>
          <div className="bg-bordeaux absolute right-0 bottom-[6%] size-[22%] rounded-full" />
          <img
            src={inst.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="animate-drift absolute -top-[2%] -right-[6%] h-[58%] w-auto object-contain drop-shadow-2xl"
          />
        </>
      ) : null}
      {projeto.variante === 3 ? (
        <>
          <div className="bg-teal absolute top-0 left-0 -z-10 size-[58%] rounded-[45%_55%_60%_40%/50%_45%_55%_50%]" />
          <SoundBars className="text-teal/50 absolute right-0 bottom-[4%] -z-10 h-[22%]" count={18} />
          <div className="absolute inset-y-[2%] right-[6%] w-[70%]" style={{ clipPath: "url(#clip-lira)" }}>
            {foto}
          </div>
          <img
            src={inst.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="animate-drift absolute bottom-0 left-[2%] h-[56%] w-auto object-contain drop-shadow-2xl"
          />
        </>
      ) : null}
    </div>
  );
}

const fundos = { 1: "bg-paper", 2: "bg-offwhite", 3: "bg-paper" } as const;

/** Card compacto, usado na página inicial. */
export function ProjectCard({ projeto }: { projeto: Projeto }) {
  return (
    <article
      className={cn(
        "group border-border shadow-soft hover:shadow-lift relative flex h-full flex-col overflow-hidden border p-7 transition-all duration-500 hover:-translate-y-1.5",
        fundos[projeto.variante],
        projeto.variante === 1 && "rounded-[2.5rem_2.5rem_2.5rem_0.75rem]",
        projeto.variante === 2 && "rounded-[10rem_10rem_2rem_2rem] pt-10",
        projeto.variante === 3 && "rounded-[0.75rem_2.5rem_2.5rem_2.5rem]",
      )}
    >
      <ProjectArt projeto={projeto} className="aspect-square w-full" />
      <p className="text-gold-deep font-display mt-8 text-xs font-bold tracking-[0.2em] uppercase">
        Projeto {String(projeto.variante).padStart(2, "0")}
      </p>
      <h3 className="text-navy mt-2 text-2xl font-extrabold">{projeto.nome}</h3>
      <p className="text-muted-foreground mt-3 flex-1 text-sm">{projeto.resumo}</p>
      <Link to="/projetos/$slug" params={{ slug: projeto.slug }} className={glass("frost", "sm", "mt-6 self-start")}>
        Conheça o projeto
        <ArrowRight className="size-4" aria-hidden="true" />
        <span className="sr-only">: {projeto.nome}</span>
      </Link>
    </article>
  );
}
