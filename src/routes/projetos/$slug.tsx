import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BarChart3, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { getProjeto, type Projeto } from "@/content/projects";
import { vazio } from "@/content/site";
import { seo } from "@/lib/seo";
import { Eyebrow, Frequencies, OrchestraDots, Rings, SoundBars, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, corFundo, glass, type Tom } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { PhotoGrid } from "@/components/site/Gallery";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const projeto = getProjeto(params.slug);
    if (!projeto) throw notFound();
    return { nome: projeto.nome, resumo: projeto.resumo };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? seo(loaderData.nome, loaderData.resumo) : seo("Projeto", "Projeto da Lira Santa Rita de Viçosa.", { noindex: true }),
  }),
  component: ProjetoPage,
  notFoundComponent: () => (
    <section className="bg-navy-deep text-paper px-5 pt-40 pb-28 text-center">
      <h1 className="text-4xl font-extrabold">Projeto não encontrado</h1>
      <Link to="/projetos" className={glass("gold", "md", "mt-8")}>
        Ver todos os projetos
      </Link>
    </section>
  ),
  errorComponent: () => (
    <section className="bg-navy-deep text-paper px-5 pt-40 pb-28 text-center">
      <h1 className="text-4xl font-extrabold">Não foi possível carregar o projeto</h1>
      <Link to="/projetos" className={glass("gold", "md", "mt-8")}>
        Ver todos os projetos
      </Link>
    </section>
  ),
});

// Cada projeto tem a sua paleta e a sua composição.
const temas: Record<Projeto["variante"], { acento: Tom; forte: Tom; ctaTom: Tom; ctaAcento: Tom; ctaLayout: "lira" | "campana" | "regencia" }> = {
  1: { acento: "lavender", forte: "navy", ctaTom: "lavender", ctaAcento: "navy", ctaLayout: "lira" },
  2: { acento: "gold", forte: "bordeaux", ctaTom: "navy", ctaAcento: "gold", ctaLayout: "campana" },
  3: { acento: "teal", forte: "teal", ctaTom: "offwhite", ctaAcento: "teal", ctaLayout: "regencia" },
};

function ProjetoPage() {
  const { slug } = Route.useParams();
  const projeto = getProjeto(slug);
  if (!projeto) return null;
  const t = temas[projeto.variante];
  const v = projeto.variante;
  const temIndicadores = projeto.indicadores.some((i) => i.valor);

  return (
    <>
      <PageHero
        eyebrow={`Projeto ${String(v).padStart(2, "0")}`}
        title={projeto.nome}
        description={<p>{projeto.resumo}</p>}
        image={projeto.capa}
      />

      {/* Sobre o projeto */}
      <section className="bg-paper py-24 lg:py-32" aria-labelledby="sobre">
        <Container className={cn("grid gap-14", v === 2 ? "lg:grid-cols-[1.4fr_1fr]" : "lg:grid-cols-[1fr_1.4fr]")}>
          <Reveal className={cn(v === 2 && "lg:order-2")}>
            <Eyebrow className="text-gold-deep mb-6">Sobre o projeto</Eyebrow>
            <h2 id="sobre" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Para que este projeto existe
            </h2>
            {v === 1 ? <StaffLines className="text-navy/25 mt-8 h-24 w-full" /> : null}
            {v === 2 ? <Rings className="text-bordeaux/50 mt-8 size-40" count={4} /> : null}
            {v === 3 ? <SoundBars className="text-teal mt-10 h-16" count={26} /> : null}
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {projeto.sobre.map((s, i) => (
              <Reveal key={s.titulo} delay={i * 80}>
                <article
                  className={cn(
                    "h-full p-7",
                    i === 0 ? cn(corFundo[t.forte], "text-paper") : "bg-offwhite text-navy",
                    v === 1 && "rounded-[2rem_2rem_2rem_0.5rem]",
                    v === 2 && (i % 2 === 0 ? "rounded-t-[5rem] rounded-b-3xl pt-12" : "rounded-3xl"),
                    v === 3 && "rounded-[0.5rem_2rem_2rem_2rem]",
                  )}
                >
                  <h3 className="text-lg font-bold">{s.titulo}</h3>
                  <p className={cn("mt-3 text-sm", i === 0 ? "text-paper/85" : "text-muted-foreground")}>{s.texto}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Objetivos */}
      <section className={cn("relative isolate overflow-hidden py-24 lg:py-28", v === 2 ? "bg-navy text-paper" : "bg-offwhite text-navy")} aria-labelledby="objetivos">
        <StaffLines flow variant={v === 3 ? "arc" : "wave"} className={cn("absolute inset-x-0 top-1/2 -z-10 h-72 w-full -translate-y-1/2", v === 2 ? "text-paper/15" : "text-navy/15")} />
        <Container>
          <Reveal>
            <Eyebrow className={cn("mb-6", v === 2 ? "text-gold" : "text-gold-deep")}>Objetivos</Eyebrow>
            <h2 id="objetivos" className="text-4xl font-extrabold sm:text-5xl">
              O que buscamos alcançar
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projeto.objetivos.map((o, i) => (
              <li key={i} className={cn(v === 1 && i % 2 === 1 && "lg:mt-10")}>
                <Reveal delay={i * 80} className="h-full">
                  {v === 3 ? (
                    <div className="bg-paper text-navy flex aspect-square flex-col items-center justify-center rounded-full p-8 text-center shadow-soft">
                      <span className="text-teal font-display text-3xl font-extrabold">{i + 1}</span>
                      <p className="mt-2 text-sm">{o}</p>
                    </div>
                  ) : v === 2 ? (
                    <div className="border-paper/25 h-full rounded-t-full border px-7 pt-20 pb-8 text-center">
                      <span className="bg-gold text-graphite font-display mx-auto flex size-12 items-center justify-center rounded-full font-extrabold">{i + 1}</span>
                      <p className="text-paper/85 mt-4 text-sm">{o}</p>
                    </div>
                  ) : (
                    <div className="bg-paper shadow-soft relative h-full rounded-[2rem_2rem_2rem_0.5rem] p-7">
                      <span className="bg-lavender text-navy font-display flex size-12 items-center justify-center rounded-full font-extrabold">{i + 1}</span>
                      <span className="bg-navy/20 mt-5 block h-px w-full" aria-hidden="true" />
                      <p className="text-muted-foreground mt-5 text-sm">{o}</p>
                    </div>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Atividades */}
      <section className="bg-paper py-24 lg:py-32" aria-labelledby="atividades">
        <Container>
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Atividades desenvolvidas</Eyebrow>
            <h2 id="atividades" className="text-navy text-4xl font-extrabold sm:text-5xl">
              O projeto na prática
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {projeto.atividades.map((a, i) => (
              <Reveal key={i} delay={i * 100} className="h-full">
                <article className="group border-border bg-paper shadow-card relative isolate flex h-full flex-col overflow-hidden rounded-[1.125rem] border">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={a.foto.src} alt={a.foto.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  {/* transição entre a fotografia e o texto: traço na cor do projeto sobre uma linha fina */}
                  <span className="bg-navy/10 block h-px w-full" aria-hidden="true">
                    <span className={cn("ml-5 block h-[3px] w-12 rounded-b-full", corFundo[t.acento])} />
                  </span>
                  <Rings className="text-navy/12 absolute -right-12 -bottom-12 -z-10 size-32" count={3} />
                  <div className="flex-1 p-5 pt-[1.375rem]">
                    <h3 className="text-navy text-lg leading-snug font-bold">{a.titulo}</h3>
                    <p className="text-muted-foreground mt-2 text-[0.9375rem] leading-relaxed">{a.texto}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Público atendido + Resultados */}
      <section className="bg-offwhite py-24 lg:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className={cn("text-paper relative isolate h-full overflow-hidden p-10 sm:p-12", corFundo[t.forte], v === 2 ? "rounded-[2.5rem_2.5rem_0.75rem_2.5rem]" : "rounded-[2.5rem_2.5rem_2.5rem_0.75rem]")} aria-labelledby="publico">
              <OrchestraDots className="text-paper/70 mb-8 h-24 w-48" />
              <Eyebrow className="text-gold mb-5">Público atendido</Eyebrow>
              <h2 id="publico" className="text-3xl font-extrabold sm:text-4xl">
                Para quem o projeto é feito
              </h2>
              <p className="text-paper/85 mt-6 flex items-start gap-3">
                <Users className="mt-1 size-5 shrink-0" aria-hidden="true" />
                {projeto.publico}
              </p>
            </article>
          </Reveal>
          <Reveal delay={120}>
            <article className="bg-paper text-navy shadow-soft h-full rounded-[2.5rem] p-10 sm:p-12" aria-labelledby="resultados">
              <Eyebrow className="text-gold-deep mb-5">Resultados e impacto</Eyebrow>
              <h2 id="resultados" className="text-3xl font-extrabold sm:text-4xl">
                Indicadores de execução
              </h2>
              <dl className="mt-8 grid gap-5 sm:grid-cols-3">
                {projeto.indicadores.map((ind) => (
                  <div key={ind.rotulo} className="border-border rounded-3xl border p-5">
                    <dd className={cn("font-display font-extrabold", ind.valor ? "text-3xl" : "text-muted-foreground text-base")}>{ind.valor || vazio}</dd>
                    <dt className="text-muted-foreground mt-2 text-xs font-semibold tracking-[0.1em] uppercase">{ind.rotulo}</dt>
                  </div>
                ))}
              </dl>
              {!temIndicadores ? (
                <p className="text-muted-foreground mt-6 flex items-start gap-3 text-sm">
                  <BarChart3 className="text-gold-deep mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Os resultados e indicadores oficiais serão publicados pela instituição. Nenhum número foi estimado.
                </p>
              ) : null}
            </article>
          </Reveal>
        </Container>
      </section>

      {/* Galeria */}
      <section className="bg-paper py-24 lg:py-28" aria-labelledby="galeria-projeto">
        <Container>
          <Reveal>
            <h2 id="galeria-projeto" className="text-navy text-3xl font-extrabold sm:text-4xl">
              Galeria do projeto
            </h2>
            <span className={cn("mt-4 block h-1 w-16 rounded-full", corFundo[t.acento])} aria-hidden="true" />
            <p className="text-muted-foreground mt-4 text-sm">Imagens ilustrativas, até a publicação dos registros oficiais.</p>
          </Reveal>
          <PhotoGrid fotos={projeto.galeria} className="mt-10 lg:grid-cols-3" />
        </Container>
      </section>

      {/* Perguntas frequentes */}
      <section className="bg-offwhite relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="faq-projeto">
        <StaffLines variant="arc" className="text-navy/10 absolute inset-x-0 top-0 -z-10 h-44 w-full" />
        <Frequencies count={16} className="text-gold-deep/30 absolute bottom-12 -left-8 -z-10 hidden h-28 xl:block" />
        <Frequencies count={16} className="text-navy/15 absolute top-24 -right-8 -z-10 hidden h-28 xl:block" />
        <Container>
          <div className="mx-auto w-full max-w-[53rem]">
            <Reveal className="text-center">
              <Eyebrow className="text-gold-deep mb-5 justify-center">Perguntas frequentes</Eyebrow>
              <h2 id="faq-projeto" className="text-navy text-3xl font-extrabold sm:text-4xl">
                Dúvidas sobre o projeto?
              </h2>
            </Reveal>
            <Faq itens={projeto.faq} className="mt-9" />
          </div>
        </Container>
      </section>

      <CtaSection
        title="Faça parte dessa trajetória musical e cultural."
        description="Acompanhe as atividades deste projeto e conheça outras iniciativas desenvolvidas pela Lira Santa Rita de Viçosa."
        tom={t.ctaTom}
        acento={t.ctaAcento}
        layout={t.ctaLayout}
      >
        <Link to="/contato" className={glass("gold", "md")}>
          Fale conosco
        </Link>
        <Link to="/projetos" className={glass("light", "md")}>
          Conheça outros projetos
        </Link>
      </CtaSection>
    </>
  );
}
