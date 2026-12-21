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

/**
 * Escala do título do hero conforme a extensão do nome oficial (nunca cortado nem abreviado):
 * curto 48–56px, médio 40–46px, longo 32–40px e uma escala própria para o nome mais extenso.
 */
function escalaHero(nome: string): { titleClassName: string; wide?: boolean } {
  if (nome.length > 120) return { titleClassName: "text-[1.3125rem] leading-[1.28] sm:text-[1.625rem] lg:text-[2rem] lg:leading-[1.25]", wide: true };
  if (nome.length > 70) return { titleClassName: "text-[1.625rem] leading-[1.2] sm:text-[2rem] lg:text-[2.375rem]", wide: true };
  if (nome.length > 30) return { titleClassName: "text-[1.875rem] leading-[1.16] sm:text-[2.375rem] lg:text-[2.75rem]", wide: true };
  return { titleClassName: "text-[2.5rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem]" };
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
      <Eyebrow className="text-gold-deep mb-4 justify-center tracking-[0.18em]">{identificacao}</Eyebrow>
      <h2 id={id} className="text-navy text-[1.625rem] leading-[1.25] font-bold text-balance sm:text-[1.875rem] lg:text-[2rem]">
        {titulo}
      </h2>
      {descricao ? <p className="text-muted-foreground mt-4 text-base">{descricao}</p> : null}
    </Reveal>
  );
}

/** Seções das páginas de projeto: respiro vertical moderado. */
const secao = "py-14 lg:py-[4.5rem]";

/**
 * Largura de cada campo na grade de 12 colunas do desktop: campos simples dividem a
 * primeira linha e os mais extensos (programa, instrumento de formalização) ganham mais espaço.
 */
function larguraInfo(infos: Projeto["informacoes"], i: number): string {
  const n = infos.length;
  if (n === 5) return i < 3 ? "lg:col-span-4" : i === 3 ? "lg:col-span-5" : "lg:col-span-7";
  // Quatro campos: lado a lado quando curtos; em duas linhas quando algum é extenso.
  if (n === 4) return infos.some((info) => info.valor.length > 40) ? "lg:col-span-6" : "lg:col-span-3";
  return "lg:col-span-4";
}

function Informacoes({ projeto }: { projeto: Projeto }) {
  const n = projeto.informacoes.length;
  return (
    <section className="bg-paper pt-10 lg:pt-12" aria-label="Informações do projeto">
      <Container>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-3.5">
          {projeto.informacoes.map((info, i) => {
            const Icone = iconesInfo[info.icone];
            return (
              <Reveal key={info.rotulo} delay={i * 40} className={cn("h-full", larguraInfo(projeto.informacoes, i), n % 2 === 1 && i === n - 1 && "sm:max-lg:col-span-2")}>
                <div className="border-border bg-offwhite/70 flex h-full items-start gap-3 rounded-[0.875rem] border px-3.5 py-3">
                  <span className="bg-paper text-navy border-navy/10 flex size-8 shrink-0 items-center justify-center rounded-[0.625rem] border" aria-hidden="true">
                    <Icone className="size-4" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-muted-foreground text-[0.8125rem] leading-tight font-medium">{info.rotulo}</dt>
                    <dd className={cn("text-navy mt-1.5 leading-snug", info.destaque ? "text-base font-bold" : "text-[0.9375rem] font-semibold")}>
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
    <section className={cn("bg-paper", secao)} aria-labelledby="atividades">
      <Container>
        <Cabecalho id="atividades" identificacao={a.identificacao} titulo={a.titulo} />
        {/* Conjunto centralizado: os cards mantêm largura moderada (até ~384px) e não se esticam. */}
        <div className={cn("mx-auto mt-9 grid gap-[1.125rem]", a.colunas === 2 ? "max-w-[49.125rem] sm:grid-cols-2" : "max-w-[74.25rem] sm:grid-cols-2 lg:grid-cols-3")}>
          {a.itens.map((item, i) => {
            const Icone = iconesAtividade[item.icone];
            return (
              <Reveal key={item.titulo} delay={i * 80} className="mx-auto h-full w-full max-w-[24rem]">
                <article className="group border-border bg-paper shadow-card relative isolate flex h-full flex-col overflow-hidden rounded-2xl border">
                  {item.foto ? (
                    <div className="h-40 overflow-hidden lg:h-[10.5rem]">
                      <img src={item.foto.src} alt={item.foto.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                  ) : (
                    // Ação prevista, sem fotografia: composição gráfica (pentagrama e ícone), sem caráter de registro.
                    <div className={cn("relative isolate flex h-[5.5rem] items-end overflow-hidden px-[1.125rem] pb-3", tema.faixa)} aria-hidden="true">
                      <StaffLines variant={i % 2 === 0 ? "wave" : "arc"} className="text-navy/20 absolute inset-x-0 top-1 -z-10 h-20 w-full" />
                      <Rings className="text-navy/15 absolute -top-10 -right-8 -z-10 size-28" count={3} />
                      <span className="bg-paper text-navy shadow-card flex size-9 items-center justify-center rounded-xl">
                        <Icone className="size-[1.125rem]" strokeWidth={1.7} />
                      </span>
                    </div>
                  )}
                  <span className="bg-navy/10 block h-px w-full" aria-hidden="true">
                    <span className={cn("ml-[1.125rem] block h-[3px] w-10 rounded-b-full", corFundo[tema.acento])} />
                  </span>
                  <div className="flex-1 p-[1.125rem] pt-4">
                    <h3 className="text-navy text-[1.0625rem] leading-snug font-bold">{item.titulo}</h3>
                    {item.publico ? (
                      <p className="text-gold-deep mt-1.5 flex items-start gap-1.5 text-[0.8125rem] leading-snug font-medium">
                        <Users className="mt-px size-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          <span className="sr-only">Público: </span>
                          {item.publico}
                        </span>
                      </p>
                    ) : null}
                    <p className="text-muted-foreground mt-2 text-[0.9375rem] leading-[1.6]">{item.descricao}</p>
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

const rotuloCampo = "text-muted-foreground text-[0.8125rem] leading-tight font-medium";
const textoCard = "border-navy/10 text-foreground/85 mt-5 space-y-3 border-t pt-5 text-[0.9375rem] leading-[1.65]";

function Acompanhamento({ projeto }: { projeto: Projeto }) {
  const a = projeto.acompanhamento;
  if (!a) return null;
  const aprovado = projeto.financeiro?.valorAprovado;
  return (
    <section className={cn("bg-offwhite relative isolate overflow-hidden", secao)} aria-labelledby="acompanhamento">
      <StaffLines variant="rise" className="text-navy/10 absolute inset-x-0 bottom-0 -z-10 h-56 w-full" />
      <Container>
        <Cabecalho id="acompanhamento" identificacao={a.identificacao} titulo={a.titulo} />
        <Reveal className="mx-auto mt-9 max-w-[48rem]">
          <div className="border-border bg-paper shadow-card rounded-[1.125rem] border p-5 sm:p-6">
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[minmax(0,1fr)_auto]">
              <div className="flex items-start gap-3">
                <span className="bg-gold/20 text-navy border-gold/60 flex size-9 shrink-0 items-center justify-center rounded-xl border" aria-hidden="true">
                  <Hourglass className="size-[1.125rem]" strokeWidth={1.7} />
                </span>
                <div>
                  <dt className={rotuloCampo}>Situação</dt>
                  <dd className="border-gold/70 bg-gold/25 text-navy mt-1.5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold">
                    <span className="bg-gold-deep size-2 shrink-0 rounded-full" aria-hidden="true" />
                    {a.situacao}
                  </dd>
                </div>
              </div>
              {aprovado !== undefined ? (
                <div className="sm:text-right">
                  <dt className={rotuloCampo}>Valor aprovado</dt>
                  <dd className="text-navy font-display mt-1 text-2xl leading-tight font-bold sm:text-[1.625rem]">{formatarReais(aprovado)}</dd>
                </div>
              ) : null}
            </dl>
            <div className={textoCard}>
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
  const valor = "text-navy font-display mt-1 leading-tight font-bold";
  return (
    <section className={cn("bg-offwhite relative isolate overflow-hidden", secao)} aria-labelledby="captacao">
      <StaffLines variant="rise" className="text-navy/10 absolute inset-x-0 bottom-0 -z-10 h-56 w-full" />
      <Container>
        <Cabecalho id="captacao" identificacao={c.identificacao} titulo={c.titulo} />
        <Reveal className="mx-auto mt-9 max-w-[50rem]">
          <div className="border-border bg-paper shadow-card rounded-[1.125rem] border p-5 sm:p-6">
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto]">
              <div>
                <dt className={rotuloCampo}>{c.rotuloValor}</dt>
                <dd className={cn(valor, "text-2xl sm:text-[1.625rem]")}>{formatarReais(autorizado)}</dd>
              </div>
              <div>
                <dt className={rotuloCampo}>Recursos captados</dt>
                <dd className={cn(valor, "text-2xl sm:text-[1.625rem]")}>{formatarReais(captado)}</dd>
              </div>
              <div>
                <dt className={rotuloCampo}>Percentual captado</dt>
                <dd className={cn(valor, "text-[1.375rem] sm:mt-1.5")}>{pctTexto}</dd>
              </div>
            </dl>
            <div
              role="progressbar"
              aria-label="Percentual captado"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pct * 10) / 10}
              aria-valuetext={`${pctTexto} captado: ${formatarReais(captado)} de ${formatarReais(autorizado)}`}
              className="bg-navy/10 mt-5 h-2 w-full overflow-hidden rounded-full"
            >
              <div className="bg-gold h-full rounded-full" style={{ width: `${pct}%` }} />
            </div>
            <div className="text-muted-foreground mt-1.5 flex justify-between text-xs font-medium" aria-hidden="true">
              <span>{formatarReais(0)}</span>
              <span>{formatarReais(autorizado)}</span>
            </div>
            <div className={textoCard}>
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
    <section id={projetoDeApoio.secao} className="bg-paper relative isolate scroll-mt-24 overflow-hidden py-16 lg:py-20" aria-labelledby="apoio-titulo">
      <StaffLines flow className="text-navy/10 absolute inset-x-0 top-1/2 -z-10 h-64 w-full -translate-y-1/2" />
      <LyreOutline className="text-gold-deep/45 absolute top-1/2 -left-12 -z-10 hidden h-[19rem] -translate-y-1/2 lg:block xl:left-10" />
      <LyreOutline className="text-navy/15 absolute top-1/2 -right-12 -z-10 hidden h-[19rem] -translate-y-1/2 lg:block xl:right-10" />
      <Container>
        <Reveal className="mx-auto max-w-[50rem] text-center">
          <Eyebrow className="text-gold-deep mb-4 justify-center tracking-[0.18em]">{a.identificacao}</Eyebrow>
          <h2 id="apoio-titulo" className="text-navy text-[1.625rem] leading-[1.25] font-bold text-balance sm:text-[1.875rem] lg:text-[2rem]">
            {a.titulo}
          </h2>
          <span className="bg-gold mx-auto mt-5 block h-[3px] w-14 rounded-full" aria-hidden="true" />
          <div className="text-foreground/85 mt-6 space-y-4 text-base leading-[1.7]">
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
      <section className={cn("bg-paper relative isolate overflow-hidden", secao)} aria-labelledby="sobre">
        <Arte variante={v} className={cn("absolute top-1/2 -left-16 -z-10 hidden h-72 -translate-y-1/2 opacity-60 2xl:block", t.arte)} />
        <Frequencies count={16} className="text-gold-deep/30 absolute right-0 bottom-10 -z-10 hidden h-24 2xl:block" />
        <Container>
          <Cabecalho id="sobre" identificacao={apresentacao.identificacao} titulo={apresentacao.titulo} />
          <Reveal delay={100} className="text-foreground/85 mx-auto mt-8 max-w-[54rem] space-y-4 text-base leading-[1.7]">
            {apresentacao.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Objetivos */}
      <section className={cn("bg-offwhite relative isolate overflow-hidden", secao)} aria-labelledby="objetivos">
        <StaffLines flow variant={v % 2 === 1 ? "wave" : "arc"} className="text-navy/10 absolute inset-x-0 top-1/2 -z-10 h-72 w-full -translate-y-1/2" />
        <Container>
          <Cabecalho id="objetivos" identificacao={objetivos.identificacao} titulo={objetivos.titulo} />
          <Reveal delay={100} className="mx-auto mt-9 max-w-[58rem]">
            <ol className="grid gap-3 md:grid-cols-2">
              {objetivos.itens.map((o, i) => (
                <li key={o} className="border-border bg-paper flex items-start gap-3 rounded-xl border px-4 py-3">
                  <span className="border-gold text-gold-deep font-display mt-px flex size-[1.375rem] shrink-0 items-center justify-center rounded-full border text-[0.6875rem] leading-none font-bold" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="text-navy text-[0.9375rem] leading-[1.5]">{o}</span>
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
        <section className={cn("bg-offwhite", secao)} aria-labelledby="galeria-projeto">
          <Container>
            <Cabecalho id="galeria-projeto" identificacao={galeria.identificacao} titulo={galeria.titulo} descricao={galeria.descricao} />
            <PhotoGrid fotos={galeria.fotos} className="mt-10 lg:grid-cols-3" />
          </Container>
        </section>
      ) : null}

      {/* Perguntas frequentes: somente quando validadas pela instituição */}
      {projeto.faq.length > 0 ? (
        <section className={cn("bg-paper relative isolate overflow-hidden", secao)} aria-labelledby="faq-projeto">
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
