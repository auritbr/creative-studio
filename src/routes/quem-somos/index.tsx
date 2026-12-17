import { createFileRoute, Link } from "@tanstack/react-router";
import { DoorOpen, Music, Users, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { compromisso, linhaDoTempo, missaoVisaoValores } from "@/content/site";
import { fotos } from "@/content/images";
import { seo } from "@/lib/seo";
import { BatonSweep, BellFlare, Eyebrow, Frequencies, LyreOutline, Rings, StaffLines, Strings } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";

const descricao =
  "Conheça a trajetória, a identidade e o trabalho desenvolvido pela Lira Santa Rita de Viçosa na promoção da música, da cultura e da formação musical junto à comunidade.";

export const Route = createFileRoute("/quem-somos/")({
  head: () => ({ meta: seo("Quem Somos", descricao) }),
  component: QuemSomos,
});

// posição de cada marco nas cinco linhas do pentagrama (0 = linha superior)
const linhas = [3, 1, 4, 0, 2];

// Cards de missão, visão e valores: mesma estrutura, cada um com fundo e desenho de linha próprios.
const cardBase = "relative isolate flex h-full flex-col overflow-hidden rounded-[1.375rem] p-6 pt-24 sm:p-7 sm:pt-28";
const cardTitulo = "mt-4 text-2xl font-bold";
const cardTexto = "mt-3 text-[0.9375rem] leading-[1.65]";

/** Pequena marca de linha no topo de cada card (24px): cordas, ondas que se abrem e vozes em paralelo. */
function Marca({ tipo, className }: { tipo: "missao" | "visao" | "valores"; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" } as const;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={cn("size-6", className)}>
      {tipo === "missao" ? (
        <>
          <path {...p} d="M5,3 C2,9 5,17 12,21 C19,17 22,9 19,3" />
          <path {...p} d="M9,6 V16 M12,6 V18 M15,6 V16" />
        </>
      ) : tipo === "visao" ? (
        <>
          <path {...p} d="M4,16 A4,4 0 0 1 8,20" />
          <path {...p} d="M4,10 A10,10 0 0 1 14,20" />
          <path {...p} d="M4,4 A16,16 0 0 1 20,20" />
        </>
      ) : (
        <>
          <path {...p} d="M2,7 C7,3 11,11 16,7 S21,5 22,6" />
          <path {...p} d="M2,12 C7,8 11,16 16,12 S21,10 22,11" />
          <path {...p} d="M2,17 C7,13 11,21 16,17 S21,15 22,16" />
        </>
      )}
    </svg>
  );
}

// Pontos de destaque de "Música, cultura e comunidade": ícone, cor e altura sobre o pentagrama.
const destaqueVisual: Record<(typeof compromisso.destaques)[number]["id"], { Icon: LucideIcon; cor: string; topo: string }> = {
  acesso: { Icon: DoorOpen, cor: "bg-bordeaux text-paper", topo: "lg:top-9" },
  convivencia: { Icon: Users, cor: "bg-teal text-paper", topo: "lg:top-2" },
  tradicao: { Icon: Music, cor: "bg-gold text-graphite", topo: "lg:top-12" },
};

/** Três aros entrelaçados: instrumentos diferentes em harmonia. */
function ArosEntrelacados({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true" focusable="false" className={cn("pointer-events-none w-auto", className)}>
      {[52, 100, 148].map((cx, i) => (
        <circle key={cx} cx={cx} cy={i === 1 ? 70 : 52} r="44" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

function QuemSomos() {
  const { missao, visao, valores } = missaoVisaoValores;
  return (
    <>
      <PageHero eyebrow="Institucional" title="Quem Somos" description={<p>{descricao}</p>} image={fotos.praca} />

      {/* Nossa história */}
      <section className="bg-paper relative isolate overflow-hidden pt-24 pb-28 lg:pt-28 lg:pb-36" aria-labelledby="historia">
        <StaffLines variant="arc" className="text-navy/10 absolute inset-x-0 top-0 -z-10 h-52 w-full" />
        <LyreOutline className="text-gold-deep/40 absolute top-1/2 -left-24 -z-10 hidden h-[22rem] -translate-y-1/2 xl:block" />
        <BellFlare className="text-navy/20 absolute top-1/2 -right-20 -z-10 hidden h-64 -translate-y-1/2 xl:block" />
        <StaffLines variant="rise" className="text-gold-deep/20 absolute inset-x-0 bottom-0 -z-10 h-40 w-full" />
        <Container>
          <Reveal className="mx-auto max-w-[53rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">Nossa história</Eyebrow>
            <h2 id="historia" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Uma banda de música que pertence à sua comunidade
            </h2>
            <div className="text-muted-foreground mt-7 space-y-5 text-base leading-[1.8]">
              <p>
                As liras e bandas de música fazem parte da vida cultural brasileira: acompanham festas, celebrações e
                encontros, e formam músicos de geração em geração. A Lira Santa Rita de Viçosa integra essa tradição.
              </p>
              <p>
                Espaço reservado para o histórico oficial da instituição: fundação, pessoas e acontecimentos marcantes.
                Nenhuma data ou fato foi incluído sem confirmação.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Nossa trajetória — linha do tempo em pentagrama */}
      <section className="bg-navy text-paper relative overflow-hidden py-24 lg:py-32" aria-labelledby="trajetoria">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-gold mb-6">Nossa trajetória</Eyebrow>
            <h2 id="trajetoria" className="text-4xl font-extrabold sm:text-5xl">
              Uma história escrita em cinco linhas
            </h2>
            <p className="text-paper/75 mt-6">
              A linha do tempo está pronta para receber as datas e os marcos oficiais da instituição.
            </p>
          </Reveal>

          <Reveal className="relative mt-16">
            {/* pentagrama (desktop) */}
            <div className="absolute inset-x-0 top-0 hidden h-40 flex-col justify-between lg:flex" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="bg-paper/30 block h-px w-full" />
              ))}
            </div>
            <span className="bg-paper/60 absolute top-0 left-0 hidden h-40 w-[3px] lg:block" aria-hidden="true" />
            <span className="bg-paper/60 absolute top-0 right-0 hidden h-40 w-[3px] lg:block" aria-hidden="true" />

            <ol className="border-paper/25 relative ml-3 space-y-10 border-l pl-8 lg:ml-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:space-y-0 lg:border-0 lg:pl-0">
              {linhaDoTempo.map((m, i) => {
                const linha = linhas[i % linhas.length] ?? 2;
                return (
                  <li key={i} className="relative lg:pt-52">
                    {/* nota sobre a linha */}
                    <span
                      className="bg-gold absolute top-1 -left-[2.45rem] block size-4 rounded-full lg:left-6 lg:h-5 lg:w-7 lg:-translate-y-1/2 lg:-rotate-[20deg] lg:rounded-[50%]"
                      style={{ ["--y" as string]: `${linha * 2.5}rem` }}
                      data-nota=""
                      aria-hidden="true"
                    />
                    <span
                      className="bg-gold/70 absolute hidden w-px lg:left-[3.05rem] lg:block"
                      style={{ top: `${linha * 2.5}rem`, height: `${12.5 - linha * 2.5}rem` }}
                      aria-hidden="true"
                    />
                    <p className="text-gold font-display text-2xl font-extrabold">{m.ano}</p>
                    <h3 className="mt-2 text-[1.0625rem] font-bold">{m.titulo}</h3>
                    <p className="text-paper/75 mt-2 text-sm">{m.texto}</p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* Missão, visão e valores */}
      <section className="bg-paper py-24 lg:py-28" aria-labelledby="missao">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-gold-deep mb-6">Missão, visão e valores</Eyebrow>
            <h2 id="missao" className="text-navy text-4xl font-extrabold sm:text-5xl">
              O que nos orienta
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
            <Reveal className="h-full">
              <article className={cn(cardBase, "bg-navy text-paper")}>
                <LyreOutline className="text-gold/45 absolute -top-28 -right-20 -z-10 h-80" />
                <Strings className="text-paper/15 absolute -top-8 right-28 -z-10 h-36" />
                <Marca tipo="missao" className="text-gold" />
                <h3 className={cardTitulo}>Missão</h3>
                <p className={cn(cardTexto, "text-paper/85")}>{missao}</p>
              </article>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <article className={cn(cardBase, "bg-lavender text-navy")}>
                <Rings count={5} className="text-navy/25 absolute -top-28 -right-28 -z-10 size-72" />
                <BatonSweep className="text-bordeaux/45 absolute top-3 right-5 -z-10 h-24" />
                <Marca tipo="visao" className="text-bordeaux" />
                <h3 className={cardTitulo}>Visão</h3>
                <p className={cn(cardTexto, "text-navy/85")}>{visao}</p>
              </article>
            </Reveal>
            <Reveal delay={200} className="h-full">
              <article className={cn(cardBase, "bg-teal text-paper")}>
                <StaffLines className="text-paper/30 absolute inset-x-0 -top-4 -z-10 h-32 w-full" />
                <ArosEntrelacados className="text-gold/55 absolute top-4 -right-6 -z-10 h-24" />
                <Marca tipo="valores" className="text-gold" />
                <h3 className={cardTitulo}>Valores</h3>
                <p className={cn(cardTexto, "text-paper/90")}>{valores}</p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Formação musical e atuação cultural */}
      <section className="bg-offwhite relative overflow-hidden py-24 lg:py-28" aria-labelledby="formacao">
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Formação musical e atuação cultural</Eyebrow>
            <h2 id="formacao" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Aprender tocando, tocar convivendo
            </h2>
            <p className="text-muted-foreground mt-7 text-base">
              Na tradição das bandas de música, a formação acontece no convívio: a prática de conjunto ensina técnica,
              escuta e responsabilidade. As apresentações levam esse trabalho ao encontro do público.
            </p>
            <StaffLines className="text-navy/25 mt-6 h-16 w-full max-w-sm" />
            <Link to="/projetos" className={glass("dark", "md", "mt-6")}>
              Conheça nossos projetos
            </Link>
          </Reveal>
          <Reveal delay={120} className="relative isolate mx-auto w-full max-w-xl pb-12 pl-8 sm:pb-14 sm:pl-14">
            <Rings count={3} className="text-teal/40 absolute -top-10 -right-10 -z-10 size-48" />
            <StaffLines variant="arc" className="text-navy/15 absolute inset-x-0 -bottom-6 -z-10 h-28 w-full" />
            <div className="shadow-soft aspect-[4/3] overflow-hidden rounded-[2rem_2rem_2rem_0.5rem]">
              <img src={fotos.aula.src} alt={fotos.aula.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <div className="shadow-soft absolute bottom-0 left-0 aspect-[4/3] w-[44%] overflow-hidden rounded-[1.25rem]">
              <img src={fotos.ensaio.src} alt={fotos.ensaio.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Nosso compromisso — três pontos ligados por um pentagrama */}
      <section className="bg-paper relative isolate overflow-hidden py-24 lg:py-28" aria-labelledby="compromisso">
        <Frequencies count={14} className="text-gold-deep/25 absolute top-16 -left-6 -z-10 hidden h-24 xl:block" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">{compromisso.identificacao}</Eyebrow>
            <h2 id="compromisso" className="text-navy text-4xl font-extrabold sm:text-5xl">
              {compromisso.titulo}
            </h2>
            <div className="text-muted-foreground mt-7 space-y-5 text-base">
              {compromisso.paragrafos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="relative mt-12 lg:mt-14">
            <StaffLines className="text-navy/25 absolute inset-x-0 top-0 hidden h-32 w-full lg:block" />
            <StaffLines className="text-navy/25 mb-6 h-12 w-full lg:hidden" />
            <ol className="grid gap-8 lg:grid-cols-3 lg:gap-10">
              {compromisso.destaques.map((d) => {
                const { Icon, cor, topo } = destaqueVisual[d.id];
                return (
                  <li key={d.id} className="flex gap-4 lg:block lg:text-center">
                    {/* a "nota" fica sobre as linhas; o texto começa abaixo delas */}
                    <div className="relative shrink-0 lg:h-36">
                      <span className={cn("ring-paper relative flex size-14 items-center justify-center rounded-full ring-4 lg:absolute lg:left-1/2 lg:-translate-x-1/2", cor, topo)}>
                        <span className="border-navy/25 absolute -inset-2.5 rounded-full border border-dashed" aria-hidden="true" />
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="lg:mx-auto lg:max-w-xs">
                      <h3 className="text-navy text-lg font-bold">{d.titulo}</h3>
                      <p className="text-muted-foreground mt-2 text-[0.9375rem]">{d.texto}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </Container>
      </section>

      <CtaSection
        title="Uma história construída por meio da música."
        description="Conheça as pessoas, os projetos e as iniciativas que fazem parte da trajetória da Lira Santa Rita de Viçosa."
        tom="lavender"
        acento="navy"
        layout="regencia"
      >
        <Link to="/quem-somos/equipe" className={glass("dark", "md")}>
          Conheça nossa equipe
        </Link>
        <Link to="/projetos" className={glass("frost", "md")}>
          Conheça nossos projetos
        </Link>
      </CtaSection>
    </>
  );
}
