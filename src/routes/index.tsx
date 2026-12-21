import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileCheck2, FileText, Music, Newspaper, ShieldCheck, type LucideIcon } from "lucide-react";
import { site } from "@/content/site";
import { ctaInicial, secaoNoticias, secaoProjetos, secaoSobre, secaoTransparencia } from "@/content/home";
import { fotos } from "@/content/images";
import { projetoDeApoio, projetos } from "@/content/projects";
import { noticias } from "@/content/news";
import { seo } from "@/lib/seo";
import { Eyebrow, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { ProjectCard } from "@/components/site/ProjectCard";
import { NewsCard } from "@/components/site/NewsCard";
import { Partners } from "@/components/site/Partners";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/")({
  head: () => ({ meta: seo(site.nome, `${site.slogan} ${site.descricao}`) }),
  component: Index,
});

/** Cabeçalho centralizado das seções da página inicial (mesmo padrão de Parceiros). */
function Cabecalho({ id, icon: Icon, selo, titulo, descricao }: { id: string; icon: LucideIcon; selo: string; titulo: string; descricao: string; botao?: string }) {
  return (
    <Reveal className="mx-auto max-w-[50rem] text-center">
      <p className="text-gold-deep font-display flex items-center justify-center gap-2 text-xs font-bold tracking-[0.22em] uppercase">
        <Icon className="size-4" aria-hidden="true" />
        {selo}
      </p>
      <h2 id={id} className="text-navy mt-5 text-4xl font-extrabold sm:text-5xl">
        {titulo}
      </h2>
      <p className="text-muted-foreground mt-5 text-base">{descricao}</p>
    </Reveal>
  );
}

function Apresentacao() {
  return (
    <section className="bg-paper relative overflow-hidden py-20 lg:py-24" aria-labelledby="apresentacao-titulo">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow className="text-gold-deep mb-6">{secaoSobre.selo}</Eyebrow>
          <h2 id="apresentacao-titulo" className="text-navy text-4xl font-extrabold sm:text-5xl">
            {secaoSobre.titulo}
          </h2>
          <p className="text-muted-foreground mt-7 text-base">{secaoSobre.texto}</p>
          <dl className="border-navy/10 mt-7 border-t">
            {secaoSobre.itens.map((item) => (
              <div key={item.titulo} className="border-navy/10 grid gap-x-5 gap-y-1 border-b py-3.5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                <dt className="text-navy font-display flex items-baseline gap-2 text-[0.9375rem] font-bold">
                  <span className="bg-gold size-1.5 shrink-0 -translate-y-0.5 rounded-full" aria-hidden="true" />
                  {item.titulo}
                </dt>
                <dd className="text-muted-foreground text-[0.9375rem] leading-relaxed">{item.descricao}</dd>
              </div>
            ))}
          </dl>
          <Link to="/quem-somos" className={glass("dark", "md", "mt-8")}>
            {secaoSobre.botao}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={120} className="relative isolate mx-auto w-full max-w-[36rem] py-6 lg:max-w-none">
          {/* Pentagrama atrás da fotografia, ultrapassando suas laterais */}
          <StaffLines className="text-navy/20 absolute inset-x-[-5%] bottom-[-1rem] -z-10 h-44 w-[110%] lg:inset-x-[-9%] lg:w-[118%]" />
          {/* Arco aberto no canto superior direito */}
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            focusable="false"
            className="text-gold-deep/70 absolute top-[-0.5rem] right-[-1rem] -z-10 size-28 lg:top-[-1.75rem] lg:right-[-3rem] lg:size-36"
          >
            <path d="M30,8 A62,62 0 0 1 92,70" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d="M30,20 A50,50 0 0 1 80,70" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <img
            src={fotos.desfile.src}
            alt={fotos.desfile.alt}
            width={1472}
            height={1104}
            loading="lazy"
            decoding="async"
            className="shadow-card aspect-[4/3] w-full rounded-[1.5rem] object-cover"
          />
          {/* Detalhe colorido no canto inferior esquerdo */}
          <span className="absolute bottom-3 left-6 flex h-1 w-24 overflow-hidden rounded-full" aria-hidden="true">
            <span className="bg-navy flex-[2]" />
            <span className="bg-gold flex-1" />
            <span className="bg-bordeaux flex-1" />
          </span>
        </Reveal>
      </Container>
    </section>
  );
}

function ProjetosSecao() {
  return (
    <section className="bg-paper relative overflow-hidden py-20 lg:py-24" aria-labelledby="projetos-titulo">
      <StaffLines variant="arc" className="text-navy/10 absolute inset-x-0 top-10 h-64 w-full" />
      <Container className="relative">
        <Cabecalho id="projetos-titulo" icon={Music} {...secaoProjetos} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* A página inicial mantém três cards; os cinco projetos estão em /projetos. */}
          {projetos.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 100} className={i === 1 ? "lg:mt-10" : ""}>
              <ProjectCard projeto={p} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Link to="/projetos" className={glass("dark", "md")}>
            {secaoProjetos.botao}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

function Noticias() {
  return (
    <section className="bg-offwhite relative py-20 lg:py-24" aria-labelledby="noticias-titulo">
      <Container>
        <Cabecalho id="noticias-titulo" icon={Newspaper} {...secaoNoticias} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {noticias.slice(0, 3).map((n, i) => (
            <Reveal key={n.slug} delay={i * 100}>
              <NewsCard noticia={n} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Link to="/noticias" className={glass("dark", "md")}>
            {secaoNoticias.botao}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

function Transparencia() {
  return (
    <section className="bg-offwhite py-16 lg:py-20" aria-labelledby="transparencia-titulo">
      <Container>
        <Reveal className="mx-auto max-w-[70rem]">
          <div className="border-border bg-paper shadow-card relative isolate grid gap-5 overflow-hidden rounded-[1.375rem] border p-6 sm:p-7 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-7">
            <StaffLines variant="rise" className="text-navy/8 absolute right-0 bottom-0 -z-10 hidden h-full w-1/2 md:block" />
            <span className="bg-offwhite text-navy border-navy/8 flex size-14 items-center justify-center rounded-2xl border" aria-hidden="true">
              <FileCheck2 className="size-7" strokeWidth={1.6} />
            </span>
            <div>
              <p className="text-gold-deep font-display flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                {secaoTransparencia.selo}
              </p>
              <h2 id="transparencia-titulo" className="text-navy mt-2.5 text-2xl leading-tight font-extrabold sm:text-[1.625rem]">
                {secaoTransparencia.titulo}
              </h2>
              <div className="text-muted-foreground mt-2.5 max-w-2xl space-y-2 text-[0.9375rem] leading-relaxed">
                {secaoTransparencia.paragrafos.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <Link to="/quem-somos/transparencia" className={glass("dark", "md", "justify-self-start md:justify-self-end")}>
              <FileText className="size-4" aria-hidden="true" />
              {secaoTransparencia.botao}
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Index() {
  return (
    <>
      <HeroCarousel />
      <Apresentacao />
      <ProjetosSecao />
      <Noticias />
      <Partners />
      <Transparencia />
      <CtaSection title={ctaInicial.titulo} description={ctaInicial.descricao} tom="navy" acento="gold" layout="lira">
        <Link to="/projetos" className={glass("gold", "md")}>
          {ctaInicial.botoes.projetos}
        </Link>
        <Link to="/projetos/$slug" params={{ slug: projetoDeApoio.slug }} hash={projetoDeApoio.secao} className={glass("light", "md")}>
          {ctaInicial.botoes.apoio}
        </Link>
        <Link to="/contato" className={glass("light", "md")}>
          {ctaInicial.botoes.contato}
        </Link>
      </CtaSection>
    </>
  );
}
