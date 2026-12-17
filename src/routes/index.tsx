import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";
import { site, areasDeAtuacao } from "@/content/site";
import { fotos, instrumentos } from "@/content/images";
import { projetos } from "@/content/projects";
import { noticias } from "@/content/news";
import { seo } from "@/lib/seo";
import { Eyebrow, OrchestraDots, Rings, SoundBars, SoundWave, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { ProjectCard } from "@/components/site/ProjectCard";
import { NewsCard } from "@/components/site/NewsCard";
import { Partners } from "@/components/site/Partners";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/")({
  head: () => ({ meta: seo(site.nome, `${site.slogan} ${site.descricao}`) }),
  component: Index,
});

function Hero() {
  return (
    <section className="bg-navy-deep text-paper relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={fotos.concerto.src}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(95deg, color-mix(in oklab, var(--navy-deep) 97%, transparent) 0%, color-mix(in oklab, var(--navy-deep) 84%, transparent) 45%, color-mix(in oklab, var(--navy-deep) 35%, transparent) 100%), linear-gradient(0deg, color-mix(in oklab, var(--navy-deep) 85%, transparent), transparent 50%)",
        }}
      />
      <StaffLines flow className="text-gold/40 absolute inset-x-0 bottom-[4%] -z-10 h-72 w-full" />

      {/* composição: trompete ultrapassando um grande círculo dourado */}
      <div className="pointer-events-none absolute right-[-22%] bottom-[-6%] -z-10 aspect-square w-[78vw] max-w-[46rem] sm:right-[-8%] lg:top-1/2 lg:right-[-4%] lg:bottom-auto lg:w-[46vw] lg:-translate-y-[44%]">
        <div className="bg-gold/90 absolute inset-[12%] rounded-full" />
        <Rings className="text-paper/35 absolute inset-0 size-full" count={3} />
        <div className="bg-bordeaux absolute top-[6%] left-[4%] size-[20%] rounded-full" />
        <div className="border-paper/50 absolute right-[6%] bottom-[10%] size-[16%] rounded-full border" />
        <img
          src={instrumentos.trompete.src}
          alt=""
          decoding="async"
          className="animate-drift absolute inset-[-4%] size-[108%] object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.45)]"
        />
      </div>

      <Container className="relative pt-36 pb-36 lg:pt-40">
        <div className="animate-page-in max-w-3xl">
          <Eyebrow className="text-gold mb-7">{site.selo}</Eyebrow>
          <h1 className="text-[clamp(2.9rem,8.2vw,6.6rem)] font-extrabold">
            Lira Santa Rita <span className="text-gold">de Viçosa</span>
          </h1>
          <p className="text-paper/90 font-display mt-8 max-w-xl text-xl font-semibold sm:text-2xl">{site.slogan}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/quem-somos" className={glass("gold", "lg")}>
              Conheça nossa história
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link to="/projetos" className={glass("light", "lg")}>
              Conheça nossos projetos
            </Link>
          </div>
        </div>
      </Container>
      <SoundWave className="text-paper absolute inset-x-0 -bottom-px" />
    </section>
  );
}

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
          <Eyebrow className="text-gold-deep mb-6">A instituição</Eyebrow>
          <h2 id="apresentacao-titulo" className="text-navy text-4xl font-extrabold sm:text-5xl">
            Tradição musical, cultura e compromisso com a comunidade
          </h2>
          <div className="text-muted-foreground mt-7 space-y-5 text-base sm:text-lg">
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

function Areas() {
  const [a1, a2, a3, a4, a5] = areasDeAtuacao;
  return (
    <section className="bg-offwhite relative overflow-hidden py-24 lg:py-32" aria-labelledby="areas-titulo">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow className="text-gold-deep mb-6">Áreas de atuação</Eyebrow>
          <h2 id="areas-titulo" className="text-navy text-4xl font-extrabold sm:text-5xl">
            Cinco linhas de uma mesma partitura
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* 1 — painel azul-marinho com clarinete */}
          <Reveal className="lg:col-span-7">
            <article className="bg-navy text-paper relative isolate h-full min-h-80 overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_0.75rem] p-8 sm:p-10">
              <div className="bg-steel/40 absolute -top-16 -right-16 -z-10 size-72 rounded-full" />
              <img
                src={instrumentos.clarinete.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="animate-drift absolute -right-6 -bottom-10 -z-10 h-[115%] w-auto object-contain opacity-95"
              />
              <p className="text-gold font-display text-sm font-bold">01</p>
              <h3 className="mt-3 max-w-xs text-3xl font-extrabold">{a1.titulo}</h3>
              <p className="text-paper/80 mt-4 max-w-xs">{a1.texto}</p>
            </article>
          </Reveal>

          {/* 2 — fotografia circular, como a pele de um tambor */}
          <Reveal delay={80} className="lg:col-span-5">
            <article className="flex h-full items-center gap-6">
              <div className="relative aspect-square w-[44%] shrink-0">
                <Rings className="text-bordeaux/50 absolute -inset-[8%] size-[116%]" count={2} />
                <img src={fotos.praca.src} alt={fotos.praca.alt} loading="lazy" decoding="async" className="size-full rounded-full object-cover" />
              </div>
              <div>
                <p className="text-bordeaux font-display text-sm font-bold">02</p>
                <h3 className="text-navy mt-2 text-2xl font-extrabold">{a2.titulo}</h3>
                <p className="text-muted-foreground mt-3 text-sm">{a2.texto}</p>
              </div>
            </article>
          </Reveal>

          {/* 3 — arco dourado, como uma campânula */}
          <Reveal className="lg:col-span-4">
            <article className="bg-gold text-graphite relative h-full overflow-hidden rounded-t-full px-8 pt-24 pb-10 text-center">
              <Rings className="text-graphite/25 absolute -top-24 left-1/2 size-64 -translate-x-1/2" count={4} />
              <p className="font-display relative text-sm font-bold">03</p>
              <h3 className="relative mt-2 text-2xl font-extrabold">{a3.titulo}</h3>
              <p className="text-graphite/85 relative mt-3 text-sm">{a3.texto}</p>
            </article>
          </Reveal>

          {/* 4 — fotografia recortada em lira */}
          <Reveal delay={80} className="lg:col-span-4">
            <article className="bg-teal text-paper relative isolate h-full min-h-80 overflow-hidden rounded-[2.5rem] p-8">
              <div className="absolute -right-6 -bottom-8 -z-10 h-[78%] w-[62%]" style={{ clipPath: "url(#clip-lira)" }}>
                <img src={fotos.partitura.src} alt="" loading="lazy" decoding="async" className="size-full object-cover opacity-80" />
              </div>
              <p className="text-lavender font-display text-sm font-bold">04</p>
              <h3 className="mt-2 max-w-[12rem] text-2xl font-extrabold">{a4.titulo}</h3>
              <p className="text-paper/85 mt-3 max-w-[13rem] text-sm">{a4.texto}</p>
            </article>
          </Reveal>

          {/* 5 — círculos dispostos como uma orquestra */}
          <Reveal delay={160} className="lg:col-span-4">
            <article className="bg-lavender text-navy relative h-full overflow-hidden rounded-[2.5rem_2.5rem_0.75rem_2.5rem] p-8">
              <OrchestraDots className="text-navy mb-6 h-24 w-44" />
              <p className="text-bordeaux font-display text-sm font-bold">05</p>
              <h3 className="mt-2 text-2xl font-extrabold">{a5.titulo}</h3>
              <p className="text-navy/80 mt-3 text-sm">{a5.texto}</p>
            </article>
          </Reveal>
        </div>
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

function Equipe() {
  return (
    <section className="bg-graphite text-paper relative isolate overflow-hidden py-24 lg:py-32" aria-labelledby="equipe-titulo">
      <StaffLines flow variant="rise" className="text-gold/25 absolute inset-x-0 bottom-0 -z-10 h-80 w-full" />
      <Container className="grid items-center gap-16 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <Eyebrow className="text-gold mb-6">Equipe e músicos</Eyebrow>
          <h2 id="equipe-titulo" className="text-4xl font-extrabold sm:text-5xl">
            Quem faz a música acontecer
          </h2>
          <p className="text-paper/80 mt-7 max-w-lg text-base sm:text-lg">
            Regência, professores, músicos e equipe institucional: cada pessoa ocupa um lugar no conjunto, como cada
            instrumento ocupa o seu na partitura.
          </p>
          <OrchestraDots className="text-gold mt-10 h-24 w-48" />
          <Link to="/quem-somos/equipe" className={glass("light", "md", "mt-10")}>
            Conheça nossa equipe
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto aspect-[6/5] w-full max-w-2xl">
          <div className="bg-bordeaux absolute top-[10%] left-[30%] size-[46%] rounded-full" />
          <div className="absolute top-0 left-0 h-[86%] w-[34%]" style={{ clipPath: "url(#clip-violino)" }}>
            <img src={fotos.regencia.src} alt={fotos.regencia.alt} loading="lazy" decoding="async" className="size-full object-cover" />
          </div>
          <img
            src={fotos.percussao.src}
            alt={fotos.percussao.alt}
            loading="lazy"
            decoding="async"
            className="border-graphite absolute top-[4%] right-[4%] size-[34%] rounded-full border-[6px] object-cover"
          />
          <div className="absolute right-0 bottom-0 h-[58%] w-[40%]" style={{ clipPath: "url(#clip-campana)" }}>
            <img src={fotos.metais.src} alt={fotos.metais.alt} loading="lazy" decoding="async" className="size-full object-cover" />
          </div>
          <img
            src={instrumentos.saxofone.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="animate-drift absolute bottom-[-4%] left-[30%] h-[78%] w-auto object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]"
          />
          <div className="border-gold absolute bottom-[6%] left-[4%] size-[14%] rounded-full border" />
        </Reveal>
      </Container>
    </section>
  );
}

function GaleriaSecao() {
  const img = "size-full object-cover transition-transform duration-700 hover:scale-105";
  return (
    <section className="bg-paper relative overflow-hidden py-24 lg:py-32" aria-labelledby="galeria-titulo">
      <Container>
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow className="text-gold-deep mb-6">Galeria de fotos</Eyebrow>
            <h2 id="galeria-titulo" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Momentos que ficam na memória
            </h2>
          </div>
          <Link to="/galeria" className={glass("dark", "md", "self-start sm:self-auto")}>
            Ver galeria de fotos
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal className="mt-14 grid grid-cols-6 gap-4 lg:grid-cols-12 lg:grid-rows-[15rem_15rem]">
          <div className="col-span-6 aspect-[16/10] overflow-hidden rounded-[2.5rem_2.5rem_0.75rem_2.5rem] lg:col-span-6 lg:row-span-2 lg:aspect-auto">
            <img src={fotos.plateia.src} alt={fotos.plateia.alt} loading="lazy" decoding="async" className={img} />
          </div>
          <div className="col-span-3 flex items-center justify-center lg:col-span-3">
            <div className="aspect-square h-full max-h-60 overflow-hidden rounded-full">
              <img src={fotos.tuba.src} alt={fotos.tuba.alt} loading="lazy" decoding="async" className={img} />
            </div>
          </div>
          <div className="col-span-3 aspect-square overflow-hidden rounded-3xl lg:col-span-3 lg:aspect-auto">
            <img src={fotos.jovens.src} alt={fotos.jovens.alt} loading="lazy" decoding="async" className={img} />
          </div>
          <div className="col-span-4 aspect-[16/10] overflow-hidden lg:col-span-4 lg:aspect-auto" style={{ clipPath: "url(#clip-onda)" }}>
            <img src={fotos.desfile.src} alt={fotos.desfile.alt} loading="lazy" decoding="async" className={img} />
          </div>
          <div className="bg-lavender relative col-span-2 flex items-end overflow-hidden rounded-t-full lg:col-span-2">
            <img src={instrumentos.caixa.src} alt="" loading="lazy" decoding="async" className="animate-drift mx-auto w-[92%] object-contain pb-3" />
          </div>
        </Reveal>
        <p className="text-muted-foreground mt-6 text-xs">Imagens ilustrativas, até a publicação dos registros oficiais.</p>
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
    <section className="bg-teal text-paper relative isolate overflow-hidden py-24 lg:py-28" aria-labelledby="transparencia-titulo">
      <StaffLines flow className="text-paper/20 absolute inset-x-0 top-1/2 -z-10 h-72 w-full -translate-y-1/2" />
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <Eyebrow className="text-lavender mb-6">Transparência institucional</Eyebrow>
          <h2 id="transparencia-titulo" className="text-4xl font-extrabold sm:text-5xl">
            Responsabilidade que também se compartilha
          </h2>
          <p className="text-paper/85 mt-7 max-w-xl text-base sm:text-lg">
            Como organização cultural sem fins lucrativos, a Lira mantém o compromisso de tornar acessíveis documentos e
            registros de sua atuação.
          </p>
          <Link to="/quem-somos/transparencia" className={glass("light", "md", "mt-9")}>
            Acesse nossa transparência
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* documentos sobrepostos, com linhas de partitura no lugar do texto */}
        <Reveal delay={120} className="relative mx-auto aspect-[5/4] w-full max-w-md" aria-hidden="true">
          <div className="bg-gold absolute top-0 right-[6%] size-[46%] rounded-full" />
          <div className="bg-paper/25 absolute top-[14%] left-[14%] h-[78%] w-[52%] -rotate-6 rounded-3xl" />
          <div className="bg-paper text-navy shadow-lift absolute top-[10%] left-[24%] h-[82%] w-[54%] rotate-3 rounded-3xl p-6">
            <FileText className="text-bordeaux size-8" />
            <div className="mt-6 space-y-[7px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="bg-navy/30 block h-px w-full" />
              ))}
            </div>
            <div className="mt-6 space-y-[7px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="bg-navy/30 block h-px w-full" />
              ))}
            </div>
            <SoundBars className="text-teal mt-6 h-8" count={14} />
          </div>
          <div className="border-paper/60 absolute bottom-[4%] left-[4%] size-[20%] rounded-full border" />
        </Reveal>
      </Container>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Apresentacao />
      <Areas />
      <ProjetosSecao />
      <Equipe />
      <GaleriaSecao />
      <Noticias />
      <Transparencia />
      <Partners />
      <CtaSection
        title="A música aproxima pessoas e transforma histórias."
        description="Conheça a Lira Santa Rita de Viçosa, acompanhe nossas atividades e descubra como fazer parte dessa trajetória."
        tom="navy"
        acento="gold"
        instrumento="lira"
        layout="circulo"
        foto={fotos.regencia}
      >
        <Link to="/contato" className={glass("gold", "lg")}>
          Fale conosco
        </Link>
        <Link to="/projetos" className={glass("light", "lg")}>
          Conheça nossos projetos
        </Link>
      </CtaSection>
    </>
  );
}
