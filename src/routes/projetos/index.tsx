import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { fotos } from "@/content/images";
import { projetos } from "@/content/projects";
import { vazio } from "@/content/site";
import { seo } from "@/lib/seo";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { ProjectArt } from "@/components/site/ProjectCard";
import { CtaSection } from "@/components/site/CtaSection";

const descricao =
  "Conheça os projetos e iniciativas desenvolvidos pela Lira Santa Rita de Viçosa, voltados à promoção da música, da cultura, da formação musical e da participação comunitária.";

export const Route = createFileRoute("/projetos/")({
  head: () => ({ meta: seo("Projetos", descricao) }),
  component: Projetos,
});

const fundos = { 1: "bg-paper", 2: "bg-offwhite", 3: "bg-paper" } as const;
const numeros = { 1: "text-lavender", 2: "text-gold/60", 3: "text-teal/30" } as const;

function Projetos() {
  return (
    <>
      <PageHero eyebrow="Iniciativas" title="Projetos" description={<p>{descricao}</p>} image={fotos.jovens} />

      {projetos.map((p, i) => (
        <section key={p.slug} className={cn("relative overflow-hidden py-20 lg:py-28", fundos[p.variante])} aria-labelledby={`projeto-${p.slug}`}>
          <Container className={cn("grid items-center gap-14 lg:grid-cols-2", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
            <Reveal>
              <ProjectArt projeto={p} className="mx-auto aspect-square w-full max-w-xl" />
            </Reveal>
            <Reveal delay={120} className="relative">
              <p className={cn("font-display pointer-events-none text-[7rem] leading-none font-extrabold select-none sm:text-[9rem]", numeros[p.variante])} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 id={`projeto-${p.slug}`} className="text-navy -mt-8 text-4xl font-extrabold sm:-mt-12 sm:text-5xl">
                {p.nome}
              </h2>
              <p className="text-muted-foreground mt-6 max-w-xl text-base sm:text-lg">{p.resumo}</p>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {p.informacoes.map((info) => (
                  <div key={info.rotulo} className="border-gold border-l-2 pl-4">
                    <dt className="text-bordeaux text-xs font-bold tracking-[0.16em] uppercase">{info.rotulo}</dt>
                    <dd className="text-navy font-display mt-1 font-bold">{info.valor || vazio}</dd>
                  </div>
                ))}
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

      <CtaSection
        title="Projetos que ampliam o acesso à música e à cultura."
        description="Conheça nossas iniciativas, acompanhe as atividades desenvolvidas e descubra formas de participar e colaborar com a Lira Santa Rita de Viçosa."
        tom="bordeaux"
        acento="gold"
        instrumento="trombone"
        layout="aneis"
        foto={fotos.desfile}
      >
        <Link to="/contato" className={glass("gold", "lg")}>
          Fale conosco
        </Link>
        <Link to="/noticias" className={glass("light", "lg")}>
          Acompanhe nossas notícias
        </Link>
      </CtaSection>
    </>
  );
}
