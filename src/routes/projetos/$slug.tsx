import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import {
  Archive,
  ArrowLeftRight,
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  CalendarDays,
  Drum,
  FileSignature,
  GraduationCap,
  Handshake,
  Hourglass,
  Landmark,
  MapPin,
  Music,
  Music2,
  Presentation,
  Scale,
  ScrollText,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getProjeto, projetoDeApoio, slugsAntigos, type IconeAtividade, type IconeInfo, type Projeto } from "@/content/projects";
import { formatarPercentual, formatarReais, percentualCaptado } from "@/lib/projetos";
import { seo } from "@/lib/seo";
import { BatonSweep, BellFlare, Eyebrow, Frequencies, HornCoil, LyreOutline, Rings, StaffLines, Strings } from "@/components/music/Shapes";
import { Container, Reveal, corFundo, glass, type Tom } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { PhotoGrid } from "@/components/site/Gallery";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { BotaoProjeto, SituacaoBadge } from "@/components/site/ProjectCard";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    // Endereços dos antigos projetos demonstrativos levam aos projetos oficiais.
    const novo = slugsAntigos[params.slug];
    if (novo) throw redirect({ to: "/projetos/$slug", params: { slug: novo }, statusCode: 301 });
    const projeto = getProjeto(params.slug);
    if (!projeto) throw notFound();
    return { titulo: projeto.nomeCurto, descricao: projeto.heroDescricao };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? seo(loaderData.titulo, loaderData.descricao) : seo("Projeto", "Projeto da Lira Santa Rita de Viçosa.", { noindex: true }),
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
type Tema = { acento: Tom; ctaTom: Tom; ctaAcento: Tom; ctaLayout: "lira" | "campana" | "regencia" | "cordas" | "orquestra"; faixa: string; arte: string };
const temas: Record<Projeto["variante"], Tema> = {
  1: { acento: "lavender", ctaTom: "lavender", ctaAcento: "navy", ctaLayout: "lira", faixa: "bg-lavender/55", arte: "text-navy/45" },
  2: { acento: "gold", ctaTom: "navy", ctaAcento: "gold", ctaLayout: "campana", faixa: "bg-gold/25", arte: "text-bordeaux/45" },
  3: { acento: "teal", ctaTom: "offwhite", ctaAcento: "teal", ctaLayout: "regencia", faixa: "bg-teal/12", arte: "text-teal/60" },
  4: { acento: "steel", ctaTom: "steel", ctaAcento: "gold", ctaLayout: "cordas", faixa: "bg-steel/25", arte: "text-navy/45" },
  5: { acento: "bordeaux", ctaTom: "bordeaux", ctaAcento: "gold", ctaLayout: "orquestra", faixa: "bg-bordeaux/10", arte: "text-bordeaux/50" },
};

const iconesInfo: Record<IconeInfo, LucideIcon> = {
  situacao: BadgeCheck,
  local: MapPin,
  ano: CalendarDays,
  instrumento: FileSignature,
  programa: Landmark,
  publico: Users,
  parceria: Handshake,
  origem: ScrollText,
  valor: Banknote,
  captado: Wallet,
  mecanismo: Scale,
};

const iconesAtividade: Record<IconeAtividade, LucideIcon> = {
  formacao: GraduationCap,
  acervo: Archive,
  qualificacao: BookOpenCheck,
  intercambio: ArrowLeftRight,
  flauta: Music2,
  fanfarra: Drum,
  oficina: Music,
  vivencia: Users,
  pedagogica: Presentation,
  institucional: Scale,
};

/** Escala do título do hero conforme a extensão do nome oficial (nunca cortado nem abreviado). */
function escalaHero(nome: string): { titleClassName?: string; wide?: boolean } {
  if (nome.length > 120) return { titleClassName: "text-[1.5rem] leading-[1.22] sm:text-[1.875rem] lg:text-[2.375rem]", wide: true };
  if (nome.length > 70) return { titleClassName: "text-[1.75rem] leading-[1.18] sm:text-4xl lg:text-[2.875rem]", wide: true };
  if (nome.length > 30) return { titleClassName: "text-[2.125rem] leading-[1.12] sm:text-5xl lg:text-[3.5rem]", wide: true };
  return {};
}

/** Desenho de linha próprio de cada projeto, usado nas extremidades das seções. */
function Arte({ variante, className }: { variante: Projeto["variante"]; className: string }) {
  if (variante === 1) return <LyreOutline className={className} />;
  if (variante === 2) return <BellFlare className={className} />;
  if (variante === 3) return <BatonSweep className={className} />;
  if (variante === 4) return <Strings className={className} />;
  return <HornCoil className={className} />;
}

function Cabecalho({ id, identificacao, titulo, descricao }: { id: string; identificacao: string; titulo: string; descricao?: string }) {
  return (
    <Reveal className="mx-auto max-w-[52rem] text-center">
      <Eyebrow className="text-gold-deep mb-5 justify-center">{identificacao}</Eyebrow>
      <h2 id={id} className="text-navy text-3xl font-extrabold text-balance sm:text-4xl">
        {titulo}
      </h2>
      {descricao ? <p className="text-muted-foreground mt-5 text-base">{descricao}</p> : null}
    </Reveal>
  );
}

function Informacoes({ projeto }: { projeto: Projeto }) {
  const n = projeto.informacoes.length;
  return (
    <section className="bg-paper pt-12 lg:pt-14" aria-label="Informações do projeto">
      <Container>
        <dl className={cn("grid gap-3 sm:grid-cols-2", n === 4 && "lg:grid-cols-4", n === 5 && "lg:grid-cols-6", n === 6 && "lg:grid-cols-3")}>
          {projeto.informacoes.map((info, i) => {
            const Icone = iconesInfo[info.icone];
            return (
              <Reveal
                key={info.rotulo}
                delay={i * 50}
                className={cn("h-full", n === 5 && (i < 2 ? "lg:col-span-3" : "lg:col-span-2"), n % 2 === 1 && i === n - 1 && "sm:max-lg:col-span-2")}
              >
                <div className="border-border bg-offwhite/70 flex h-full items-start gap-3.5 rounded-2xl border p-4">
                  <span className="bg-paper text-navy border-navy/10 flex size-9 shrink-0 items-center justify-center rounded-xl border" aria-hidden="true">
                    <Icone className="size-[1.125rem]" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">{info.rotulo}</dt>
                    <dd className={cn("text-navy mt-1.5 leading-snug", info.destaque ? "font-display text-xl font-extrabold" : "text-[0.9375rem] font-semibold")}>
                      {info.situacao ? <SituacaoBadge situacao={projeto.situacao} /> : info.valor}
                    </dd>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}

function Atividades({ projeto, tema }: { projeto: Projeto; tema: Tema }) {
  const a = projeto.atividades;
  if (!a) return null;
  return (
    <section className="bg-paper py-20 lg:py-24" aria-labelledby="atividades">
      <Container>
        <Cabecalho id="atividades" identificacao={a.identificacao} titulo={a.titulo} />
        <div className={cn("mx-auto mt-12 grid gap-5 lg:gap-6", a.colunas === 2 ? "max-w-[64rem] md:grid-cols-2" : "md:grid-cols-3")}>
          {a.itens.map((item, i) => {
            const Icone = iconesAtividade[item.icone];
            return (
              <Reveal key={item.titulo} delay={i * 90} className="h-full">
                <article className="group border-border bg-paper shadow-card relative isolate flex h-full flex-col overflow-hidden rounded-[1.125rem] border">
                  {item.foto ? (
                    <div className="aspect-[3/2] overflow-hidden">
                      <img src={item.foto.src} alt={item.foto.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                  ) : (
                    // Sem fotografia oficial: composição gráfica (pentagrama e ícone), sem caráter de registro.
                    <div className={cn("relative isolate flex h-32 items-end overflow-hidden px-5 pb-4", tema.faixa)} aria-hidden="true">
                      <StaffLines variant={i % 2 === 0 ? "wave" : "arc"} className="text-navy/20 absolute inset-x-0 top-3 -z-10 h-24 w-full" />
                      <Rings className="text-navy/15 absolute -top-10 -right-8 -z-10 size-36" count={3} />
                      <span className="bg-paper text-navy shadow-card flex size-12 items-center justify-center rounded-2xl">
                        <Icone className="size-6" strokeWidth={1.6} />
                      </span>
                    </div>
                  )}
                  <span className="bg-navy/10 block h-px w-full" aria-hidden="true">
                    <span className={cn("ml-5 block h-[3px] w-12 rounded-b-full", corFundo[tema.acento])} />
                  </span>
                  <div className="flex-1 p-5 pt-[1.375rem] sm:p-6">
                    <h3 className="text-navy text-lg leading-snug font-bold">{item.titulo}</h3>
                    {item.publico ? (
                      <p className="text-gold-deep mt-2 flex items-center gap-1.5 text-[0.8125rem] font-semibold">
                        <Users className="size-3.5" aria-hidden="true" />
                        <span className="sr-only">Público: </span>
                        {item.publico}
                      </p>
                    ) : null}
                    <p className="text-muted-foreground mt-2.5 text-[0.9375rem] leading-relaxed">{item.descricao}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function Acompanhamento({ projeto }: { projeto: Projeto }) {
  const a = projeto.acompanhamento;
  if (!a) return null;
  return (
    <section className="bg-offwhite relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="acompanhamento">
      <StaffLines variant="rise" className="text-navy/10 absolute inset-x-0 bottom-0 -z-10 h-56 w-full" />
      <Container>
        <Cabecalho id="acompanhamento" identificacao={a.identificacao} titulo={a.titulo} />
        <Reveal className="mx-auto mt-10 max-w-[46rem]">
          <div className="border-border bg-paper shadow-card rounded-[1.375rem] border p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="bg-gold/20 text-navy border-gold/60 flex size-12 shrink-0 items-center justify-center rounded-2xl border" aria-hidden="true">
                <Hourglass className="size-6" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">Situação</p>
                <p className="border-gold/70 bg-gold/25 text-navy mt-1.5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.9375rem] font-bold">
                  <span className="bg-gold-deep size-2 shrink-0 rounded-full" aria-hidden="true" />
                  {a.situacao}
                </p>
              </div>
            </div>
            <div className="border-navy/10 text-foreground/85 mt-6 space-y-4 border-t pt-6 text-base leading-[1.7]">
              {a.paragrafos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Captacao({ projeto }: { projeto: Projeto }) {
  const c = projeto.captacao;
  const autorizado = projeto.financeiro?.valorAutorizado;
  if (!c || autorizado === undefined) return null;
  const captado = projeto.financeiro?.valorCaptado ?? 0;
  const pct = percentualCaptado(captado, autorizado);
  const pctTexto = formatarPercentual(pct);
  return (
    <section className="bg-offwhite relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="captacao">
      <StaffLines variant="rise" className="text-navy/10 absolute inset-x-0 bottom-0 -z-10 h-56 w-full" />
      <Container>
        <Cabecalho id="captacao" identificacao={c.identificacao} titulo={c.titulo} />
        <Reveal className="mx-auto mt-10 max-w-[50rem]">
          <div className="border-border bg-paper shadow-card rounded-[1.375rem] border p-6 sm:p-9">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <div>
                <p className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">{c.rotuloValor}</p>
                <p className="text-navy font-display mt-2 text-3xl leading-none font-extrabold sm:text-[2.5rem]">{formatarReais(autorizado)}</p>
              </div>
              <dl className="flex gap-8 text-left">
                <div>
                  <dt className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">Captado</dt>
                  <dd className="text-navy font-display mt-1.5 text-xl font-extrabold">{formatarReais(captado)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">Percentual captado</dt>
                  <dd className="text-navy font-display mt-1.5 text-xl font-extrabold">{pctTexto}</dd>
                </div>
              </dl>
            </div>
            <div
              role="progressbar"
              aria-label="Percentual captado"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pct * 10) / 10}
              aria-valuetext={`${pctTexto} captado: ${formatarReais(captado)} de ${formatarReais(autorizado)}`}
              className="bg-navy/10 mt-7 h-2 w-full overflow-hidden rounded-full"
            >
              <div className="bg-gold h-full rounded-full" style={{ width: `${pct}%` }} />
            </div>
            <div className="text-muted-foreground mt-2 flex justify-between text-xs font-medium" aria-hidden="true">
              <span>{formatarReais(0)}</span>
              <span>{formatarReais(autorizado)}</span>
            </div>
            <div className="border-navy/10 text-foreground/85 mt-6 space-y-4 border-t pt-6 text-base leading-[1.7]">
              {c.paragrafos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Apoio({ projeto }: { projeto: Projeto }) {
  const a = projeto.apoio;
  if (!a) return null;
  return (
    <section id={projetoDeApoio.secao} className="bg-paper relative isolate scroll-mt-24 overflow-hidden py-20 lg:py-28" aria-labelledby="apoio-titulo">
      <StaffLines flow className="text-navy/10 absolute inset-x-0 top-1/2 -z-10 h-64 w-full -translate-y-1/2" />
      <LyreOutline className="text-gold-deep/45 absolute top-1/2 -left-12 -z-10 hidden h-[26rem] -translate-y-1/2 lg:block xl:left-6" />
      <LyreOutline className="text-navy/15 absolute top-1/2 -right-12 -z-10 hidden h-[26rem] -translate-y-1/2 lg:block xl:right-6" />
      <Container>
        <Reveal className="mx-auto max-w-[50rem] text-center">
          <Eyebrow className="text-gold-deep mb-5 justify-center">{a.identificacao}</Eyebrow>
          <h2 id="apoio-titulo" className="text-navy text-3xl font-extrabold text-balance sm:text-4xl lg:text-5xl">
            {a.titulo}
          </h2>
          <span className="bg-gold mx-auto mt-7 block h-1 w-16 rounded-full" aria-hidden="true" />
          <div className="text-navy/85 mt-7 space-y-5 text-lg leading-[1.7]">
            {a.paragrafos.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ProjetoPage() {
  const { slug } = Route.useParams();
  const projeto = getProjeto(slug);
  if (!projeto) return null;
  const v = projeto.variante;
  const t = temas[v];
  const { apresentacao, objetivos, galeria, cta } = projeto;

  return (
    <>
      <PageHero eyebrow="Projeto" title={projeto.nome} description={<p>{projeto.heroDescricao}</p>} image={projeto.capa} {...escalaHero(projeto.nome)} />

      <Informacoes projeto={projeto} />

      {/* Sobre o projeto */}
      <section className="bg-paper relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="sobre">
        <Arte variante={v} className={cn("absolute top-1/2 -left-16 -z-10 hidden h-72 -translate-y-1/2 opacity-60 2xl:block", t.arte)} />
        <Frequencies count={16} className="text-gold-deep/30 absolute right-0 bottom-10 -z-10 hidden h-24 2xl:block" />
        <Container>
          <Cabecalho id="sobre" identificacao={apresentacao.identificacao} titulo={apresentacao.titulo} />
          <Reveal delay={100} className="text-foreground/85 mx-auto mt-10 max-w-[54rem] space-y-5 text-base leading-[1.75]">
            {apresentacao.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Objetivos */}
      <section className="bg-offwhite relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="objetivos">
        <StaffLines flow variant={v % 2 === 1 ? "wave" : "arc"} className="text-navy/10 absolute inset-x-0 top-1/2 -z-10 h-72 w-full -translate-y-1/2" />
        <Container>
          <Cabecalho id="objetivos" identificacao={objetivos.identificacao} titulo={objetivos.titulo} />
          <Reveal delay={100} className="mx-auto mt-10 max-w-[62rem]">
            <ol className="border-border bg-paper shadow-card grid gap-x-10 rounded-[1.375rem] border px-6 py-3 sm:px-8 md:grid-cols-2">
              {objetivos.itens.map((o, i) => (
                <li key={o} className="border-navy/10 flex items-start gap-3.5 border-b py-4 last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
                  <span className="border-gold text-gold-deep font-display mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="text-navy text-base leading-snug">{o}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <Atividades projeto={projeto} tema={t} />
      <Acompanhamento projeto={projeto} />
      <Captacao projeto={projeto} />
      <Apoio projeto={projeto} />

      {/* Galeria: somente registros oficiais vinculados ao projeto */}
      {galeria && galeria.fotos.length > 0 ? (
        <section className="bg-offwhite py-20 lg:py-24" aria-labelledby="galeria-projeto">
          <Container>
            <Cabecalho id="galeria-projeto" identificacao={galeria.identificacao} titulo={galeria.titulo} descricao={galeria.descricao} />
            <PhotoGrid fotos={galeria.fotos} className="mt-10 lg:grid-cols-3" />
          </Container>
        </section>
      ) : null}

      {/* Perguntas frequentes: somente quando validadas pela instituição */}
      {projeto.faq.length > 0 ? (
        <section className="bg-paper relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="faq-projeto">
          <Container>
            <div className="mx-auto w-full max-w-[53rem]">
              <Cabecalho id="faq-projeto" identificacao="Perguntas frequentes" titulo="Dúvidas sobre o projeto?" />
              <Faq itens={projeto.faq} className="mt-9" />
            </div>
          </Container>
        </section>
      ) : null}

      <CtaSection title={cta.titulo} description={cta.descricao} tom={t.ctaTom} acento={t.ctaAcento} layout={t.ctaLayout}>
        <BotaoProjeto botao={cta.botoes[0]} className={glass("gold", "md")} />
        <BotaoProjeto botao={cta.botoes[1]} className={glass("light", "md")} />
      </CtaSection>
    </>
  );
}
