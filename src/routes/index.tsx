import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileCheck2, FileText, ShieldCheck } from "lucide-react";
import { site } from "@/content/site";
import { secaoTransparencia } from "@/content/home";
import { fotos } from "@/content/images";
import { projetos } from "@/content/projects";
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

function Apresentacao() {
  return (
    <section className="bg-paper relative overflow-hidden py-24 lg:py-32" aria-labelledby="apresentacao-titulo">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative mx-auto aspect-[5/6] w-full max-w-lg">
          <div className="bg-lavender absolute top-[8%] right-0 size-[62%] rounded-full" />
          <StaffLines className="text-navy/25 absolute inset-x-[-10%] top-[34%] h-[36%] w-[120%]" />
          <div className="absolute inset-y-0 left-0 w-[66%]" style={{ clipPath: "url(#clip-violino)" }}>
            <img src={fotos.ensaio.src} alt={fotos.ensaio.alt} loading="lazy" decoding="async" className="size-full object-cover" />
          </div>
          <img
            src={fotos.madeiras.src}
            alt={fotos.madeiras.alt}
            loading="lazy"
            decoding="async"
            className="border-paper absolute right-[2%] bottom-[4%] size-[40%] rounded-full border-[6px] object-cover"
          />
          <div className="bg-gold absolute top-[2%] right-[14%] size-[12%] rounded-full" />
          <div className="border-bordeaux absolute bottom-0 left-[52%] size-[18%] rounded-full border" />
        </Reveal>
        <Reveal delay={120}>
          <Eyebrow className="text-gold-deep mb-6">Sobre nós</Eyebrow>
          <h2 id="apresentacao-titulo" className="text-navy text-4xl font-extrabold sm:text-5xl">
            Tradição musical, cultura e compromisso com a comunidade
          </h2>
          <div className="text-muted-foreground mt-7 space-y-5 text-base">
            <p>
              A Lira Santa Rita de Viçosa é um Ponto de Cultura que reúne pessoas em torno da música: quem ensina, quem
              aprende, quem toca e quem escuta.
            </p>
            <p>
              Por meio da formação musical, das apresentações e de projetos culturais, a instituição valoriza a tradição
              das bandas de música e aproxima diferentes gerações.
            </p>
          </div>
          <Link to="/quem-somos" className={glass("dark", "md", "mt-9")}>
            Conheça a Lira
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

function ProjetosSecao() {
  return (
    <section className="bg-paper relative overflow-hidden py-24 lg:py-32" aria-labelledby="projetos-titulo">
      <StaffLines variant="arc" className="text-navy/10 absolute inset-x-0 top-10 h-64 w-full" />
      <Container className="relative">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow className="text-gold-deep mb-6">Nossos projetos</Eyebrow>
            <h2 id="projetos-titulo" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Iniciativas que levam a música mais longe
            </h2>
          </div>
          <Link to="/projetos" className={glass("dark", "md", "self-start sm:self-auto")}>
            Ver todos os projetos
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projetos.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100} className={i === 1 ? "lg:mt-10" : ""}>
              <ProjectCard projeto={p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Noticias() {
  return (
    <section className="bg-offwhite relative py-24 lg:py-32" aria-labelledby="noticias-titulo">
      <Container>
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow className="text-gold-deep mb-6">Últimas notícias</Eyebrow>
            <h2 id="noticias-titulo" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Acompanhe a Lira
            </h2>
          </div>
          <Link to="/noticias" className={glass("dark", "md", "self-start sm:self-auto")}>
            Ver todas as notícias
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {noticias.slice(0, 3).map((n, i) => (
            <Reveal key={n.slug} delay={i * 100}>
              <NewsCard noticia={n} />
            </Reveal>
          ))}
        </div>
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
              <p className="text-muted-foreground mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed">{secaoTransparencia.descricao}</p>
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
      <CtaSection
        title="A música aproxima pessoas e transforma histórias."
        description="Conheça a Lira Santa Rita de Viçosa, acompanhe nossas atividades e descubra como fazer parte dessa trajetória."
        tom="navy"
        acento="gold"
        layout="lira"
      >
        <Link to="/contato" className={glass("gold", "md")}>
          Fale conosco
        </Link>
        <Link to="/projetos" className={glass("light", "md")}>
          Conheça nossos projetos
        </Link>
      </CtaSection>
    </>
  );
}
