import { createFileRoute, Link } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { linhaDoTempo, reconhecimentos } from "@/content/site";
import { fotos, instrumentos } from "@/content/images";
import { seo } from "@/lib/seo";
import { Eyebrow, OrchestraDots, Rings, SoundBars, StaffLines } from "@/components/music/Shapes";
import { Container, EmptyState, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";

const descricao =
  "Conheça a trajetória, a identidade e o trabalho desenvolvido pela Lira Santa Rita de Viçosa na promoção da música, da cultura e da formação musical junto à comunidade.";

export const Route = createFileRoute("/quem-somos/")({
  head: () => ({ meta: seo("Quem Somos", descricao) }),
  component: QuemSomos,
});

const reservado = "Texto a ser fornecido pela instituição.";
// posição de cada marco nas cinco linhas do pentagrama (0 = linha superior)
const linhas = [3, 1, 4, 0, 2];

function QuemSomos() {
  return (
    <>
      <PageHero eyebrow="Institucional" title="Quem Somos" description={<p>{descricao}</p>} image={fotos.praca} />

      {/* Nossa história */}
      <section className="bg-paper py-24 lg:py-32" aria-labelledby="historia">
        <Container className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Nossa história</Eyebrow>
            <h2 id="historia" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Uma banda de música que pertence à sua comunidade
            </h2>
            <div className="text-muted-foreground mt-7 space-y-5 text-base sm:text-lg">
              <p>
                As liras e bandas de música fazem parte da vida cultural brasileira: acompanham festas, celebrações e
                encontros, e formam músicos de geração em geração. A Lira Santa Rita de Viçosa integra essa tradição.
              </p>
              <p className="border-gold bg-offwhite rounded-r-2xl border-l-2 p-5 text-sm">
                Espaço reservado para o histórico oficial da instituição: fundação, pessoas e acontecimentos marcantes.
                Nenhuma data ou fato foi incluído sem confirmação.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative mx-auto aspect-[6/5] w-full max-w-xl">
            <div className="bg-steel absolute top-0 right-[4%] size-[52%] rounded-full" />
            <div className="absolute inset-y-0 left-0 w-[58%] overflow-hidden rounded-t-full">
              <img src={fotos.desfile.src} alt={fotos.desfile.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <div className="absolute right-0 bottom-0 h-[62%] w-[46%]" style={{ clipPath: "url(#clip-lira)" }}>
              <img src={fotos.instrumentos.src} alt={fotos.instrumentos.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <img
              src={instrumentos.trombone.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="animate-drift absolute top-[-6%] right-[-6%] h-[58%] w-auto object-contain drop-shadow-2xl"
            />
          </Reveal>
        </Container>
      </section>

      {/* Identidade institucional */}
      <section className="bg-lavender text-navy relative isolate overflow-hidden py-24 lg:py-28" aria-labelledby="identidade">
        <StaffLines variant="arc" className="text-navy/20 absolute inset-x-0 top-0 -z-10 h-64 w-full" />
        <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="relative mx-auto aspect-square w-full max-w-xs">
            <Rings className="text-navy/40 absolute inset-0 size-full" count={4} />
            <div className="bg-navy absolute inset-[20%] rounded-full" />
            <img src={instrumentos.lira.src} alt="" loading="lazy" decoding="async" className="animate-drift absolute inset-[6%] size-[88%] object-contain drop-shadow-2xl" />
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow className="text-bordeaux mb-6">Identidade institucional</Eyebrow>
            <h2 id="identidade" className="text-4xl font-extrabold sm:text-5xl">
              A lira como símbolo
            </h2>
            <p className="text-navy/85 mt-7 max-w-2xl text-base sm:text-lg">
              Instrumento associado à música desde a Antiguidade, a lira dá nome a muitas bandas brasileiras. Ela
              representa aquilo que orienta a instituição: a música como bem comum, cultivado em conjunto.
            </p>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                ["Natureza", "Organização cultural sem fins lucrativos"],
                ["Reconhecimento", "Ponto de Cultura"],
                ["Atuação", "Música, cultura e formação musical"],
              ].map(([t, d]) => (
                <div key={t} className="border-navy/30 border-l pl-4">
                  <dt className="text-bordeaux text-xs font-bold tracking-[0.16em] uppercase">{t}</dt>
                  <dd className="font-display mt-2 font-bold">{d}</dd>
                </div>
              ))}
            </dl>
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
                    <h3 className="mt-2 text-lg font-extrabold">{m.titulo}</h3>
                    <p className="text-paper/75 mt-2 text-sm">{m.texto}</p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* Missão, visão e valores */}
      <section className="bg-paper py-24 lg:py-32" aria-labelledby="missao">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow className="text-gold-deep mb-6">Missão, visão e valores</Eyebrow>
            <h2 id="missao" className="text-navy text-4xl font-extrabold sm:text-5xl">
              O que nos orienta
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal>
              <article className="bg-navy text-paper flex aspect-square flex-col items-center justify-center rounded-full p-12 text-center">
                <p className="text-gold font-display text-xs font-bold tracking-[0.2em] uppercase">Missão</p>
                <p className="mt-4 text-sm">{reservado}</p>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="bg-gold text-graphite flex h-full min-h-72 flex-col justify-end rounded-t-full px-10 pt-24 pb-10 text-center">
                <p className="font-display text-xs font-bold tracking-[0.2em] uppercase">Visão</p>
                <p className="mt-4 text-sm">{reservado}</p>
              </article>
            </Reveal>
            <Reveal delay={200}>
              <article className="bg-offwhite text-navy relative h-full min-h-72 overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_0.75rem] p-10">
                <SoundBars className="text-teal mb-6 h-10" count={16} />
                <p className="text-bordeaux font-display text-xs font-bold tracking-[0.2em] uppercase">Valores</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {["Valor a informar", "Valor a informar", "Valor a informar"].map((v, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="bg-gold size-2 rounded-full" aria-hidden="true" />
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
      <section className="bg-offwhite relative overflow-hidden py-24 lg:py-32" aria-labelledby="formacao">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative mx-auto aspect-[5/4] w-full max-w-xl">
            <div className="bg-teal absolute bottom-0 left-0 size-[54%] rounded-full" />
            <div className="absolute inset-y-[4%] right-0 w-[70%]" style={{ clipPath: "url(#clip-sax)" }}>
              <img src={fotos.aula.src} alt={fotos.aula.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <img src={instrumentos.clarinete.src} alt="" loading="lazy" decoding="async" className="animate-drift absolute bottom-[-4%] left-[2%] h-[80%] w-auto object-contain drop-shadow-2xl" />
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow className="text-gold-deep mb-6">Formação musical e atuação cultural</Eyebrow>
            <h2 id="formacao" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Aprender tocando, tocar convivendo
            </h2>
            <p className="text-muted-foreground mt-7 text-base sm:text-lg">
              Na tradição das bandas de música, a formação acontece no convívio: a prática de conjunto ensina técnica,
              escuta e responsabilidade. As apresentações levam esse trabalho ao encontro do público.
            </p>
            <Link to="/projetos" className={glass("dark", "md", "mt-9")}>
              Conheça nossos projetos
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Relação com a comunidade + Ponto de Cultura */}
      <section className="bg-paper py-24 lg:py-32">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="bg-bordeaux text-paper relative isolate h-full overflow-hidden rounded-[2.5rem_2.5rem_0.75rem_2.5rem] p-10 sm:p-12" aria-labelledby="comunidade">
              <OrchestraDots className="text-paper/70 mb-8 h-24 w-48" />
              <Eyebrow className="text-lavender mb-5">Relação com a comunidade</Eyebrow>
              <h2 id="comunidade" className="text-3xl font-extrabold sm:text-4xl">
                A música que acontece perto das pessoas
              </h2>
              <p className="text-paper/85 mt-6">
                Praças, ruas, escolas e celebrações são palcos naturais de uma lira. É nesse encontro com moradores,
                famílias e parceiros que a instituição renova o seu sentido.
              </p>
            </article>
          </Reveal>
          <Reveal delay={120}>
            <article className="bg-offwhite text-navy relative isolate h-full overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_0.75rem] p-10 sm:p-12" aria-labelledby="ponto">
              <Rings className="text-gold absolute -top-16 -right-16 -z-10 size-64" count={4} />
              <Eyebrow className="text-gold-deep mb-5">Ponto de Cultura</Eyebrow>
              <h2 id="ponto" className="text-3xl font-extrabold sm:text-4xl">
                Parte de uma rede cultural
              </h2>
              <p className="text-navy/80 mt-6">
                Pontos de Cultura são grupos e entidades culturais reconhecidos pela Política Nacional de Cultura Viva
                por desenvolverem ações culturais continuadas em suas comunidades. A Lira Santa Rita de Viçosa atua como
                Ponto de Cultura.
              </p>
            </article>
          </Reveal>
        </Container>
      </section>

      {/* Reconhecimentos */}
      <section className="bg-paper pb-24 lg:pb-32" aria-labelledby="reconhecimentos">
        <Container>
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Reconhecimentos institucionais</Eyebrow>
            <h2 id="reconhecimentos" className="text-navy text-3xl font-extrabold sm:text-4xl">
              Registros de uma trajetória
            </h2>
          </Reveal>
          <div className="mt-10">
            {reconhecimentos.length === 0 ? (
              <EmptyState
                title="Reconhecimentos a publicar"
                text="Títulos, certificações e homenagens recebidos pela instituição serão apresentados aqui quando disponíveis."
                icon={<Award className="size-10" aria-hidden="true" />}
              />
            ) : (
              <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {reconhecimentos.map((r) => (
                  <li key={r.titulo} className="border-border rounded-3xl border p-7">
                    {r.ano ? <p className="text-gold-deep font-display text-sm font-bold">{r.ano}</p> : null}
                    <h3 className="text-navy mt-1 text-lg font-extrabold">{r.titulo}</h3>
                    {r.descricao ? <p className="text-muted-foreground mt-2 text-sm">{r.descricao}</p> : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Container>
      </section>

      <CtaSection
        title="Uma história construída por meio da música."
        description="Conheça as pessoas, os projetos e as iniciativas que fazem parte da trajetória da Lira Santa Rita de Viçosa."
        tom="lavender"
        acento="navy"
        instrumento="lira"
        layout="aneis"
        foto={fotos.partitura}
      >
        <Link to="/quem-somos/equipe" className={glass("dark", "lg")}>
          Conheça nossa equipe
        </Link>
        <Link to="/projetos" className={glass("frost", "lg")}>
          Conheça nossos projetos
        </Link>
      </CtaSection>
    </>
  );
}
