import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BarChart3, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { instrumentos } from "@/content/images";
import { getProjeto, type Projeto } from "@/content/projects";
import { noticias } from "@/content/news";
import { documentos } from "@/content/documents";
import { vazio } from "@/content/site";
import { seo } from "@/lib/seo";
import { Eyebrow, OrchestraDots, Rings, SoundBars, StaffLines } from "@/components/music/Shapes";
import { Container, EmptyState, Reveal, corFundo, glass, type Tom } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { PhotoGrid } from "@/components/site/Gallery";
import { DocumentList } from "@/components/site/Documents";
import { NewsCard } from "@/components/site/NewsCard";
import { Partners } from "@/components/site/Partners";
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
const temas: Record<Projeto["variante"], { acento: Tom; forte: Tom; ctaTom: Tom; ctaAcento: Tom; ctaLayout: "circulo" | "arco" | "aneis" }> = {
  1: { acento: "lavender", forte: "navy", ctaTom: "lavender", ctaAcento: "navy", ctaLayout: "circulo" },
  2: { acento: "gold", forte: "bordeaux", ctaTom: "navy", ctaAcento: "gold", ctaLayout: "arco" },
  3: { acento: "teal", forte: "teal", ctaTom: "offwhite", ctaAcento: "teal", ctaLayout: "aneis" },
};

function HeroDecor({ projeto }: { projeto: Projeto }) {
  const inst = instrumentos[projeto.instrumento];
  const t = temas[projeto.variante];
  return (
    <div className="pointer-events-none absolute right-[-18%] bottom-[2%] -z-10 aspect-square w-[70vw] max-w-[34rem] sm:right-[-4%] lg:right-[2%]">
      {projeto.variante === 1 ? <div className={cn("absolute inset-[10%] rounded-full opacity-90", corFundo[t.acento])} /> : null}
      {projeto.variante === 2 ? <div className={cn("absolute inset-x-[12%] top-[8%] bottom-0 rounded-t-full opacity-90", corFundo[t.acento])} /> : null}
      {projeto.variante === 3 ? (
        <>
          <Rings className="text-paper/40 absolute inset-0 size-full" count={5} />
          <div className={cn("absolute inset-[24%] rounded-full", corFundo[t.acento])} />
        </>
      ) : null}
      <img src={inst.src} alt="" decoding="async" className="animate-drift absolute inset-[2%] size-[96%] object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)]" />
    </div>
  );
}

function ProjetoPage() {
  const { slug } = Route.useParams();
  const projeto = getProjeto(slug);
  if (!projeto) return null;
  const t = temas[projeto.variante];
  const v = projeto.variante;
  const relacionadas = noticias.filter((n) => n.projeto === projeto.slug).slice(0, 3);
  const docs = documentos.filter((d) => d.projeto === projeto.slug);
  const temIndicadores = projeto.indicadores.some((i) => i.valor);

  return (
    <>
      <PageHero
        eyebrow={`Projeto ${String(v).padStart(2, "0")}`}
        title={projeto.nome}
        description={<p>{projeto.resumo}</p>}
        image={projeto.capa}
        decor={<HeroDecor projeto={projeto} />}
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
                  <h3 className="text-xl font-extrabold">{s.titulo}</h3>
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
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {projeto.atividades.map((a, i) => (
              <Reveal key={i} delay={i * 100}>
                <article className="group h-full">
                  <div className="relative isolate aspect-[4/5]">
                    <div className={cn("absolute -z-10 size-[60%] rounded-full", corFundo[t.acento], i % 2 === 0 ? "top-0 right-0" : "bottom-0 left-0")} />
                    <div
                      className={cn("absolute inset-[6%] overflow-hidden", v === 2 && "rounded-t-full", v === 3 && "rounded-[45%_55%_50%_50%/40%_45%_55%_60%]")}
                      style={v === 1 ? { clipPath: i === 1 ? "url(#clip-lira)" : "url(#clip-violino)" } : undefined}
                    >
                      <img src={a.foto.src} alt={a.foto.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  </div>
                  <div className="border-gold mt-6 border-l-2 pl-4">
                    <h3 className="text-navy text-xl font-extrabold">{a.titulo}</h3>
                    <p className="text-muted-foreground mt-2 text-sm">{a.texto}</p>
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

      {/* Documentos */}
      <section className="bg-offwhite py-24 lg:py-28" aria-labelledby="docs-projeto">
        <Container>
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow className="text-gold-deep mb-6">Documentos e transparência</Eyebrow>
              <h2 id="docs-projeto" className="text-navy text-3xl font-extrabold sm:text-4xl">
                Editais, planos de trabalho e relatórios
              </h2>
            </div>
            <Link to="/quem-somos/transparencia" className={glass("frost", "sm", "self-start sm:self-auto")}>
              Ver toda a transparência
            </Link>
          </Reveal>
          <div className="mt-10">
            <DocumentList documentos={docs} emptyTitle="Documentos a publicar" emptyText="Editais, planos de trabalho, relatórios e prestações de contas deste projeto serão publicados aqui quando disponíveis." />
          </div>
        </Container>
      </section>

      {/* Notícias relacionadas */}
      <section className="bg-paper py-24 lg:py-28" aria-labelledby="noticias-projeto">
        <Container>
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Notícias relacionadas</Eyebrow>
            <h2 id="noticias-projeto" className="text-navy text-3xl font-extrabold sm:text-4xl">
              O projeto em notícia
            </h2>
          </Reveal>
          <div className="mt-10">
            {relacionadas.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relacionadas.map((n) => (
                  <NewsCard key={n.slug} noticia={n} />
                ))}
              </div>
            ) : (
              <EmptyState title="Ainda não há notícias sobre este projeto" text="As notícias vinculadas a este projeto aparecerão aqui." />
            )}
          </div>
        </Container>
      </section>

      <Partners projeto={projeto.slug} title="Parceiros e apoiadores do projeto" />

      <CtaSection
        title="Faça parte dessa trajetória musical e cultural."
        description="Acompanhe as atividades deste projeto e conheça outras iniciativas desenvolvidas pela Lira Santa Rita de Viçosa."
        tom={t.ctaTom}
        acento={t.ctaAcento}
        instrumento={projeto.instrumento}
        layout={t.ctaLayout}
        foto={projeto.galeria[1] ?? projeto.capa}
      >
        <Link to="/contato" className={glass(v === 2 ? "gold" : "dark", "lg")}>
          Fale conosco
        </Link>
        <Link to="/projetos" className={glass(v === 2 ? "light" : "frost", "lg")}>
          Conheça outros projetos
        </Link>
      </CtaSection>
    </>
  );
}
