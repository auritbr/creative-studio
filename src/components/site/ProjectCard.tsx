import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { projetoDeApoio, type BotaoCta, type Projeto, type TomSituacao } from "@/content/projects";
import { Rings, SoundBars, StaffLines } from "@/components/music/Shapes";
import { glass } from "./ui";

const tonsSituacao: Record<TomSituacao, { caixa: string; ponto: string }> = {
  aprovado: { caixa: "border-teal/35 bg-teal/10 text-teal", ponto: "bg-teal" },
  aguardando: { caixa: "border-gold/70 bg-gold/20 text-navy", ponto: "bg-gold-deep" },
  confirmar: { caixa: "border-navy/15 bg-navy/5 text-muted-foreground", ponto: "border-muted-foreground border bg-transparent" },
  captacao: { caixa: "border-navy/30 bg-navy/10 text-navy", ponto: "bg-navy" },
};

/** Indicador discreto da situação do projeto: a cor apenas acompanha o texto. */
export function SituacaoBadge({ situacao, className }: { situacao: Projeto["situacao"]; className?: string }) {
  const t = tonsSituacao[situacao.tom];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.8125rem] leading-tight font-semibold", t.caixa, className)}>
      <span className={cn("size-2 shrink-0 rounded-full", t.ponto)} aria-hidden="true" />
      {situacao.rotulo}
    </span>
  );
}

/** Botão de CTA definido nos dados dos projetos: página do site ou seção de apoio institucional. */
export function BotaoProjeto({ botao, className }: { botao: BotaoCta; className: string }) {
  return "apoio" in botao ? (
    <Link to="/projetos/$slug" params={{ slug: projetoDeApoio.slug }} hash={projetoDeApoio.secao} className={className}>
      {botao.rotulo}
    </Link>
  ) : (
    <Link to={botao.to} className={className}>
      {botao.rotulo}
    </Link>
  );
}

/** Composição visual própria de cada projeto: violino, campânula, lira, tambor ou harpa. */
export function ProjectArt({ projeto, className }: { projeto: Projeto; className?: string }) {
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
          <div className="absolute inset-y-0 left-[19%] w-[62%]" style={{ clipPath: "url(#clip-violino)" }}>
            {foto}
          </div>
        </>
      ) : null}
      {projeto.variante === 2 ? (
        <>
          {/* Campânula de um instrumento de sopro: disco dourado, aros da boca do instrumento e três pistos. */}
          <div className="bg-gold absolute bottom-[3%] left-0 -z-10 size-[58%] rounded-full" />
          <svg
            viewBox="0 0 200 60"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            className="text-bordeaux/45 pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[27%] w-full"
          >
            {[0, 1, 2].map((k) => (
              <ellipse key={k} cx="100" cy="30" rx={99 - k * 7} ry={28 - k * 4.5} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity={1 - k * 0.25} />
            ))}
          </svg>
          <div className="absolute top-[9%] right-[7%] -z-10 flex flex-col gap-[0.6rem]" aria-hidden="true">
            {[0, 1, 2].map((k) => (
              <span key={k} className="border-bordeaux/55 block size-6 rounded-full border sm:size-8" />
            ))}
          </div>
          <div className="absolute top-0 bottom-[5%] left-[15%] w-[70%]" style={{ clipPath: "url(#clip-sopro)" }}>
            {foto}
          </div>
        </>
      ) : null}
      {projeto.variante === 3 ? (
        <>
          <div className="bg-teal absolute top-0 left-0 -z-10 size-[58%] rounded-[45%_55%_60%_40%/50%_45%_55%_50%]" />
          <SoundBars className="text-teal/50 absolute right-0 bottom-[4%] -z-10 h-[22%]" count={18} />
          <div className="absolute inset-y-[2%] right-[13%] w-[70%]" style={{ clipPath: "url(#clip-lira)" }}>
            {foto}
          </div>
        </>
      ) : null}
      {projeto.variante === 4 ? (
        <>
          {/* Tambor: disco azul, aros concêntricos da pele do instrumento e linhas de pentagrama. */}
          <div className="bg-steel/45 absolute top-[5%] left-0 -z-10 size-[56%] rounded-full" />
          <Rings className="text-navy/35 absolute right-0 bottom-[1%] -z-10 size-[38%]" count={3} />
          <StaffLines variant="arc" className="text-navy/20 absolute inset-x-[-6%] bottom-[16%] -z-10 h-[34%] w-[112%]" />
          <div className="absolute inset-y-[7%] left-[14%] w-[72%]" style={{ clipPath: "url(#clip-tambor)" }}>
            {foto}
          </div>
        </>
      ) : null}
      {projeto.variante === 5 ? (
        <>
          {/* Harpa: mancha bordô, aro dourado e cordas em comprimentos decrescentes. */}
          <div className="bg-bordeaux/85 absolute right-0 bottom-[3%] -z-10 size-[54%] rounded-[55%_45%_40%_60%/45%_55%_45%_55%]" />
          <span className="border-gold absolute top-[3%] right-[8%] -z-10 block size-[24%] rounded-full border" aria-hidden="true" />
          <div className="absolute bottom-0 left-[2%] -z-10 flex h-[40%] items-end gap-[0.55rem]" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span key={k} className="bg-bordeaux/45 block w-px" style={{ height: `${100 - k * 13}%` }} />
            ))}
          </div>
          <div className="absolute inset-y-[2%] left-[12%] w-[74%]" style={{ clipPath: "url(#clip-harpa)" }}>
            {foto}
          </div>
        </>
      ) : null}
    </div>
  );
}

const fundos = { 1: "bg-paper", 2: "bg-offwhite", 3: "bg-paper", 4: "bg-offwhite", 5: "bg-paper" } as const;

// Área de imagem do card da página inicial: fotografia retangular com um único canto curvo,
// um arco fino atrás desse canto e um pequeno detalhe colorido na transição para o texto.
const fotoCanto = { 1: "rounded-br-[4.5rem]", 2: "rounded-tl-[4.5rem]", 3: "rounded-tr-[4.5rem]", 4: "rounded-bl-[4.5rem]", 5: "rounded-br-[4.5rem]" } as const;
const fotoArco = {
  1: "border-navy/30 -right-3 -bottom-3",
  2: "border-bordeaux/40 -top-3 -left-3",
  3: "border-teal/50 -top-3 -right-3",
  4: "border-navy/30 -bottom-3 -left-3",
  5: "border-bordeaux/40 -right-3 -bottom-3",
} as const;
const fotoBarra = { 1: "bg-lavender", 2: "bg-gold", 3: "bg-teal", 4: "bg-steel", 5: "bg-bordeaux" } as const;

function ProjectPhoto({ projeto }: { projeto: Projeto }) {
  const v = projeto.variante;
  return (
    <>
      <div className="relative isolate">
        <span className={cn("absolute -z-10 size-24 rounded-full border", fotoArco[v])} aria-hidden="true" />
        <div className={cn("aspect-[4/3] overflow-hidden rounded-[1.5rem]", fotoCanto[v])}>
          <img
            src={projeto.capa.src}
            alt={projeto.capa.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
      </div>
      <span className="mt-6 flex items-center gap-3" aria-hidden="true">
        <span className={cn("h-1 w-12 rounded-full", fotoBarra[v])} />
        <span className="bg-navy/10 h-px flex-1" />
      </span>
    </>
  );
}

/** Card compacto, usado na página inicial. */
export function ProjectCard({ projeto }: { projeto: Projeto }) {
  return (
    <article
      className={cn(
        "group border-border shadow-soft hover:shadow-lift relative flex h-full flex-col overflow-hidden border p-7 transition-all duration-500 hover:-translate-y-1.5",
        fundos[projeto.variante],
        projeto.variante === 1 && "rounded-[2.5rem_2.5rem_2.5rem_0.75rem]",
        projeto.variante === 2 && "rounded-[2.5rem]",
        projeto.variante === 3 && "rounded-[0.75rem_2.5rem_2.5rem_2.5rem]",
        projeto.variante === 4 && "rounded-[2.5rem_2.5rem_0.75rem_2.5rem]",
        projeto.variante === 5 && "rounded-[2.5rem]",
      )}
    >
      <ProjectPhoto projeto={projeto} />
      <SituacaoBadge situacao={projeto.situacao} className="mt-5 self-start" />
      <h3 className="text-navy mt-3 text-xl leading-snug font-extrabold">{projeto.nome}</h3>
      <p className="text-muted-foreground mt-3 flex-1 text-sm">{projeto.resumo}</p>
      <Link to="/projetos/$slug" params={{ slug: projeto.slug }} className={glass("frost", "sm", "mt-6 self-start")}>
        Conheça o projeto
        <ArrowRight className="size-4" aria-hidden="true" />
        <span className="sr-only">: {projeto.nome}</span>
      </Link>
    </article>
  );
}
