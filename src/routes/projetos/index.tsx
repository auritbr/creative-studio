import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { fotos } from "@/content/images";
import { paginaProjetos, projetos } from "@/content/projects";
import { seo } from "@/lib/seo";
import { BatonSweep, Eyebrow, LyreOutline, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { BotaoProjeto, ProjectArt, SituacaoBadge } from "@/components/site/ProjectCard";
import { CtaSection } from "@/components/site/CtaSection";

const { hero, apresentacao, cta } = paginaProjetos;

export const Route = createFileRoute("/projetos/")({
  head: () => ({ meta: seo(hero.titulo, hero.descricao) }),
  component: Projetos,
});

const numeros = { 1: "text-lavender", 2: "text-gold/60", 3: "text-teal/30", 4: "text-steel/45", 5: "text-bordeaux/25" } as const;

/** Nomes oficiais extensos usam uma escala menor, sem cortes nem abreviações. */
function escalaTitulo(nome: string) {
  if (nome.length > 120) return "text-2xl leading-snug sm:text-[1.75rem]";
  if (nome.length > 50) return "text-[1.75rem] leading-tight sm:text-4xl";
  return "text-4xl sm:text-5xl";
}

function Projetos() {
  return (
    <>
      <PageHero eyebrow={hero.identificacao} title={hero.titulo} description={<p>{hero.descricao}</p>} image={fotos.jovens} />

      <section className="bg-paper relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="projetos-apresentacao">
        <StaffLines variant="arc" className="text-navy/10 absolute inset-x-0 top-6 -z-10 h-56 w-full" />
        <LyreOutline className="text-gold-deep/35 absolute top-1/2 -left-10 -z-10 hidden h-72 -translate-y-1/2 xl:block" />
        <BatonSweep className="text-navy/20 absolute top-1/2 -right-24 -z-10 hidden h-56 -translate-y-1/2 xl:block" />
        <Container>
          <Reveal className="mx-auto max-w-[56rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">{apresentacao.identificacao}</Eyebrow>
            <h2 id="projetos-apresentacao" className="text-navy text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {apresentacao.titulo}
            </h2>
            <div className="text-muted-foreground mt-7 space-y-5 text-base leading-[1.75]">
              {apresentacao.paragrafos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {projetos.map((p, i) => (
        <section
          key={p.slug}
          className={cn("relative overflow-hidden py-20 lg:py-28", i % 2 === 0 ? "bg-offwhite" : "bg-paper")}
          aria-labelledby={`projeto-${p.slug}`}
        >
          <Container className={cn("grid items-center gap-14 lg:grid-cols-2", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
            <Reveal>
              <ProjectArt projeto={p} className="mx-auto aspect-square w-full max-w-xl" />
            </Reveal>
            <Reveal delay={120} className="relative">
              <p className={cn("font-display pointer-events-none text-[7rem] leading-none font-extrabold select-none sm:text-[9rem]", numeros[p.variante])} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 id={`projeto-${p.slug}`} className={cn("text-navy relative -mt-8 font-extrabold text-balance sm:-mt-12", escalaTitulo(p.nome))}>
                {p.nome}
              </h2>
              <p className="text-muted-foreground mt-6 max-w-xl text-base">{p.resumo}</p>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
                <div className="border-gold border-l-2 pl-4">
                  <dt className="text-bordeaux text-xs font-bold tracking-[0.16em] uppercase">Situação</dt>
                  <dd className="mt-1.5">
                    <SituacaoBadge situacao={p.situacao} />
                  </dd>
                </div>
                <div className="border-gold border-l-2 pl-4">
                  <dt className="text-bordeaux text-xs font-bold tracking-[0.16em] uppercase">Local</dt>
                  <dd className="text-navy font-display mt-1.5 font-bold">{p.local}</dd>
                </div>
              </dl>
              <Link to="/projetos/$slug" params={{ slug: p.slug }} className={glass("dark", "md", "mt-9")}>
                Conheça o projeto
                <ArrowRight className="size-4" aria-hidden="true" />
                <span className="sr-only">: {p.nome}</span>
              </Link>
            </Reveal>
          </Container>
        </section>
      ))}

      <CtaSection title={cta.titulo} description={cta.descricao} tom="bordeaux" acento="gold" layout="cordas">
        <BotaoProjeto botao={cta.botoes[0]} className={glass("gold", "md")} />
        <BotaoProjeto botao={cta.botoes[1]} className={glass("light", "md")} />
      </CtaSection>
    </>
  );
}
