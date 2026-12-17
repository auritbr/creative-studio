import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, DoorOpen, Handshake, Music, Telescope, Users, type LucideIcon } from "lucide-react";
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

const cardBase = "relative isolate flex h-full min-h-60 flex-col overflow-hidden rounded-[1.375rem] border p-6 sm:p-7";
const cardTitulo = "text-navy mt-5 text-[1.375rem] font-bold";
const cardTexto = "text-navy/80 mt-3 text-[0.9375rem]";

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
            <Strings className="text-gold-deep/60 mx-auto mt-8 h-14 rotate-180" />
            <div className="text-muted-foreground mt-8 space-y-5 text-base leading-[1.8]">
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
              <article className={cn(cardBase, "bg-lavender/45 border-navy/10")}>
                <span className="bg-navy absolute inset-x-7 top-0 h-1 rounded-b-full" aria-hidden="true" />
                <LyreOutline className="text-navy/25 absolute -right-9 -bottom-12 -z-10 h-52" />
                <StaffLines variant="rise" className="text-navy/15 absolute inset-x-0 bottom-0 -z-10 h-28 w-full" />
                <span className="bg-navy text-gold flex size-11 items-center justify-center rounded-xl">
                  <Compass className="size-5" aria-hidden="true" />
                </span>
                <h3 className={cardTitulo}>Missão</h3>
                <p className={cardTexto}>{missao}</p>
              </article>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <article className={cn(cardBase, "bg-gold/20 border-gold-deep/20")}>
                <span className="bg-gold-deep absolute inset-x-7 top-0 h-1 rounded-b-full" aria-hidden="true" />
                <Rings count={4} className="text-gold-deep/40 absolute -top-20 -right-20 -z-10 size-60" />
                <BatonSweep className="text-gold-deep/40 absolute -right-6 -bottom-5 -z-10 h-32" />
                <span className="bg-gold text-graphite flex size-11 items-center justify-center rounded-xl">
                  <Telescope className="size-5" aria-hidden="true" />
                </span>
                <h3 className={cardTitulo}>Visão</h3>
                <p className={cardTexto}>{visao}</p>
              </article>
            </Reveal>
            <Reveal delay={200} className="h-full">
              <article className={cn(cardBase, "bg-teal/10 border-teal/20")}>
                <span className="bg-teal absolute inset-x-7 top-0 h-1 rounded-b-full" aria-hidden="true" />
                <Strings className="text-teal/30 absolute inset-y-0 -right-6 -z-10 h-full" />
                <ArosEntrelacados className="text-teal/45 absolute -right-5 -bottom-6 -z-10 h-28" />
                <span className="bg-teal text-paper flex size-11 items-center justify-center rounded-xl">
                  <Handshake className="size-5" aria-hidden="true" />
                </span>
                <h3 className={cardTitulo}>Valores</h3>
                <ul className={cn(cardTexto, "space-y-1.5")}>
                  {valores.map((v, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span className="bg-teal size-1.5 shrink-0 rounded-full" aria-hidden="true" />
                      {v}
                    </li>
                  ))}
                </ul>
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
            <div className="border-offwhite shadow-soft absolute bottom-0 left-0 aspect-[4/3] w-[44%] overflow-hidden rounded-[1.25rem] border-4">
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

      {/* Ponto de Cultura */}
      <section className="bg-offwhite py-20 lg:py-24">
        <Container>
          <Reveal>
            <article
              className="bg-paper text-navy shadow-soft relative isolate grid gap-6 overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_0.75rem] p-8 sm:p-12 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-14"
              aria-labelledby="ponto"
            >
              <Rings className="text-gold absolute -top-16 -right-16 -z-10 size-64" count={4} />
              <div>
                <Eyebrow className="text-gold-deep mb-5">Ponto de Cultura</Eyebrow>
                <h2 id="ponto" className="text-3xl font-extrabold sm:text-4xl">
                  Parte de uma rede cultural
                </h2>
              </div>
              <p className="text-navy/80 text-base">
                Pontos de Cultura são grupos e entidades culturais reconhecidos pela Política Nacional de Cultura Viva
                por desenvolverem ações culturais continuadas em suas comunidades. A Lira Santa Rita de Viçosa atua como
                Ponto de Cultura.
              </p>
            </article>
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
