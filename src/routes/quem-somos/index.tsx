import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  ClipboardList,
  FileText,
  Image as ImageIcon,
  Images,
  Landmark,
  Medal,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  apresentacao,
  ctaQuemSomos,
  galeriaQuemSomos,
  heroQuemSomos,
  historia,
  marcosPublicos,
  missaoVisaoValores,
  reconhecimentos,
  type FotoHistorica,
  type Reconhecimento,
} from "@/content/quemSomos";
import { fotos } from "@/content/images";
import { seo } from "@/lib/seo";
import {
  BatonSweep,
  BellFlare,
  Eyebrow,
  Frequencies,
  HornCoil,
  LyreOutline,
  Rings,
  StaffLines,
  Strings,
} from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";
import { Lightbox } from "@/components/site/Gallery";

export const Route = createFileRoute("/quem-somos/")({
  head: () => ({ meta: seo(heroQuemSomos.titulo, heroQuemSomos.descricao) }),
  component: QuemSomos,
});

// Cabeçalho centralizado das seções.
const secaoTitulo = "text-4xl font-extrabold text-balance sm:text-5xl";

// Cards de missão, visão e valores: mesma estrutura, cada um com fundo e desenho de linha próprios.
const cardBase =
  "relative isolate flex h-full flex-col overflow-hidden rounded-[1.375rem] p-6 pt-24 sm:p-7 sm:pt-28";
const cardTitulo = "mt-4 text-2xl font-bold";
const cardTexto = "mt-3 text-[0.9375rem] leading-[1.65]";

const iconeReconhecimento: Record<Reconhecimento["icone"], LucideIcon> = {
  lei: ScrollText,
  mencao: Medal,
  patrimonio: Landmark,
  cadastro: ClipboardList,
  certificado: Award,
};

/** Pequena marca de linha no topo de cada card (24px): cordas, ondas que se abrem e vozes em paralelo. */
function Marca({ tipo, className }: { tipo: "missao" | "visao" | "valores"; className?: string }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
  } as const;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6", className)}
    >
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

/** Três aros entrelaçados: instrumentos diferentes em harmonia. */
function ArosEntrelacados({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 120"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none w-auto", className)}
    >
      {[52, 100, 148].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy={i === 1 ? 70 : 52}
          r="44"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Marcador da linha do tempo: cabeça de nota com haste, sobre o eixo. */
function Nota({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 34"
      aria-hidden="true"
      focusable="false"
      className={cn("text-gold h-[2.125rem] w-[1.375rem]", className)}
    >
      <ellipse cx="9" cy="26" rx="8" ry="5.6" transform="rotate(-20 9 26)" fill="currentColor" />
      <path
        d="M16.4,24 V2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Quatro posições de fotografias oficiais (2 x 2); as preenchidas abrem no visualizador. */
function FotosHistoricas() {
  const [aberta, setAberta] = useState<number | null>(null);
  const preenchidas = galeriaQuemSomos.fotos.filter((f): f is FotoHistorica => f !== null);
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {galeriaQuemSomos.fotos.map((f, i) => (
          <li key={i}>
            {f ? (
              <figure>
                <button
                  type="button"
                  onClick={() => setAberta(preenchidas.indexOf(f))}
                  aria-label={`Ampliar fotografia: ${f.alt}`}
                  className="group bg-offwhite block aspect-[3/2] w-full cursor-zoom-in overflow-hidden rounded-[1.25rem]"
                >
                  <img
                    src={f.src}
                    alt={f.alt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "size-full",
                      f.inteira
                        ? "object-contain"
                        : "object-cover transition-transform duration-700 group-hover:scale-[1.03]",
                    )}
                  />
                </button>
                {f.legenda ? (
                  <figcaption className="text-muted-foreground mt-2.5 text-[0.8125rem]">
                    {f.legenda}
                  </figcaption>
                ) : null}
              </figure>
            ) : (
              <div className="border-navy/20 bg-offwhite text-muted-foreground flex aspect-[3/2] flex-col items-center justify-center gap-2.5 rounded-[1.25rem] border border-dashed px-6 text-center">
                <ImageIcon className="text-navy/35 size-7" aria-hidden="true" />
                <p className="text-navy text-sm font-semibold">Fotografia {i + 1}</p>
                <p className="text-[0.8125rem]">
                  Espaço reservado para fotografia oficial do acervo
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>
      {aberta !== null ? (
        <Lightbox
          fotos={preenchidas}
          index={aberta}
          onClose={() => setAberta(null)}
          onIndex={setAberta}
        />
      ) : null}
    </>
  );
}

function QuemSomos() {
  const mvv = missaoVisaoValores;
  return (
    <>
      <PageHero
        eyebrow={heroQuemSomos.identificacao}
        title={heroQuemSomos.titulo}
        description={<p>{heroQuemSomos.descricao}</p>}
        image={fotos.praca}
      />

      {/* Apresentação institucional */}
      <section
        className="bg-paper relative isolate overflow-hidden py-24 lg:py-28"
        aria-labelledby="apresentacao"
      >
        <StaffLines
          variant="arc"
          className="text-navy/10 absolute inset-x-0 top-0 -z-10 h-52 w-full"
        />
        <LyreOutline className="text-gold-deep/35 absolute top-24 -left-28 -z-10 hidden h-[22rem] 2xl:block" />
        <BellFlare className="text-navy/15 absolute top-1/2 -right-24 -z-10 hidden h-64 2xl:block" />
        <BatonSweep className="text-gold-deep/30 absolute bottom-10 -left-24 -z-10 hidden h-40 2xl:block" />
        <StaffLines
          variant="rise"
          className="text-gold-deep/15 absolute inset-x-0 bottom-0 -z-10 h-32 w-full"
        />
        <Container>
          <Reveal className="mx-auto max-w-[55rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">
              {apresentacao.identificacao}
            </Eyebrow>
            <h2 id="apresentacao" className={cn(secaoTitulo, "text-navy")}>
              {apresentacao.titulo}
            </h2>
          </Reveal>
          <Reveal className="text-foreground/80 mx-auto mt-10 max-w-[55rem] space-y-6 text-base leading-[1.75]">
            {apresentacao.paragrafos.map((p) => (
              <p key={p.texto}>
                {p.destaque ? <strong className="text-navy font-bold">{p.destaque} </strong> : null}
                {p.negrito
                  ? p.texto.split(p.negrito).map((trecho, i) => (
                      <span key={i}>
                        {i > 0 && <strong className="text-navy font-bold">{p.negrito}</strong>}
                        {trecho}
                      </span>
                    ))
                  : p.texto}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Nossa história — linha do tempo */}
      <section
        className="bg-navy text-paper relative isolate overflow-hidden py-24 lg:py-28"
        aria-labelledby="historia"
      >
        <StaffLines
          variant="arc"
          className="text-paper/10 absolute inset-x-0 top-0 -z-10 h-48 w-full"
        />
        <StaffLines
          variant="rise"
          className="text-gold/15 absolute inset-x-0 bottom-0 -z-10 h-40 w-full"
        />
        <Container>
          <Reveal className="mx-auto max-w-[53rem] text-center">
            <Eyebrow className="text-gold mb-6 justify-center">{historia.identificacao}</Eyebrow>
            <h2 id="historia" className={secaoTitulo}>
              {historia.titulo}
            </h2>
            <p className="text-paper/80 mt-6 text-base leading-[1.75]">{historia.descricao}</p>
          </Reveal>

          <ol className="relative mx-auto mt-14 max-w-[64rem] space-y-9 pl-10 lg:mt-16 lg:space-y-0 lg:pl-0">
            {/* eixo cronológico: lateral no celular, central no desktop */}
            <span
              className="bg-gold/40 absolute inset-y-0 left-[0.6875rem] w-px lg:left-1/2"
              aria-hidden="true"
            />
            {marcosPublicos.map((m, i) => {
              const esquerda = i % 2 === 0;
              return (
                <li
                  key={m.titulo}
                  className={cn(
                    "relative lg:w-1/2",
                    i > 0 && "lg:-mt-10",
                    esquerda ? "lg:pr-14 lg:text-right" : "lg:ml-auto lg:pl-14",
                  )}
                >
                  <Nota
                    className={cn(
                      "absolute -top-3 -left-[2.375rem]",
                      esquerda ? "lg:right-[-0.8125rem] lg:left-auto" : "lg:left-[-0.5625rem]",
                    )}
                  />
                  <span
                    className={cn(
                      "bg-gold/45 absolute top-[0.875rem] hidden h-px w-6 lg:block",
                      esquerda ? "right-5" : "left-5",
                    )}
                    aria-hidden="true"
                  />
                  <Reveal>
                    <p className="text-gold font-display text-xl leading-tight font-extrabold sm:text-2xl">
                      {m.periodo}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold">{m.titulo}</h3>
                    <p className="text-paper/80 mt-2 text-[0.9375rem] leading-[1.65]">{m.texto}</p>
                    {m.complemento && (
                      <p className="text-paper/80 mt-2 text-[0.9375rem] leading-[1.65]">
                        {m.complemento.texto.split(m.complemento.negrito).map((trecho, idx) => (
                          <span key={idx}>
                            {idx > 0 && (
                              <strong className="font-bold">{m.complemento?.negrito}</strong>
                            )}
                            {trecho}
                          </span>
                        ))}
                      </p>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Missão, visão e valores */}
      <section className="bg-paper py-24 lg:py-28" aria-labelledby="missao">
        <Container>
          <Reveal className="mx-auto max-w-[53rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">{mvv.identificacao}</Eyebrow>
            <h2 id="missao" className={cn(secaoTitulo, "text-navy")}>
              {mvv.titulo}
            </h2>
            <p className="text-muted-foreground mt-6 text-base leading-[1.75]">{mvv.descricao}</p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
            <Reveal className="h-full">
              <article className={cn(cardBase, "bg-navy text-paper")}>
                <LyreOutline className="text-gold/45 absolute -top-28 -right-20 -z-10 h-80" />
                <Strings className="text-paper/15 absolute -top-8 right-28 -z-10 h-36" />
                <Marca tipo="missao" className="text-gold" />
                <h3 className={cardTitulo}>Missão</h3>
                <p className={cn(cardTexto, "text-paper/85")}>{mvv.missao}</p>
              </article>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <article className={cn(cardBase, "bg-lavender text-navy")}>
                <Rings
                  count={5}
                  className="text-navy/25 absolute -top-28 -right-28 -z-10 size-72"
                />
                <BatonSweep className="text-bordeaux/45 absolute top-3 right-5 -z-10 h-24" />
                <Marca tipo="visao" className="text-bordeaux" />
                <h3 className={cardTitulo}>Visão</h3>
                <p className={cn(cardTexto, "text-navy/85")}>{mvv.visao}</p>
              </article>
            </Reveal>
            <Reveal delay={200} className="h-full">
              <article className={cn(cardBase, "bg-teal text-paper")}>
                <StaffLines className="text-paper/30 absolute inset-x-0 -top-4 -z-10 h-32 w-full" />
                <ArosEntrelacados className="text-gold/55 absolute top-4 -right-6 -z-10 h-24" />
                <Marca tipo="valores" className="text-gold" />
                <h3 className={cardTitulo}>Valores</h3>
                <ul className={cn(cardTexto, "text-paper/90 space-y-2")}>
                  {mvv.valores.map((v) => (
                    <li key={v} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                      <span
                        className="bg-gold mt-[0.6em] block size-1.5 rounded-full"
                        aria-hidden="true"
                      />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Reconhecimentos */}
      <section
        className="bg-offwhite relative isolate overflow-hidden py-24 lg:py-28"
        aria-labelledby="reconhecimentos"
      >
        <HornCoil className="text-navy/10 absolute -top-16 -right-24 -z-10 hidden size-80 xl:block" />
        <Frequencies
          count={14}
          className="text-gold-deep/25 absolute bottom-14 -left-6 -z-10 hidden h-24 xl:block"
        />
        <Container>
          <Reveal className="mx-auto max-w-[53rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">
              {reconhecimentos.identificacao}
            </Eyebrow>
            <h2 id="reconhecimentos" className={cn(secaoTitulo, "text-navy")}>
              {reconhecimentos.titulo}
            </h2>
            <p className="text-muted-foreground mt-6 text-base leading-[1.75]">
              {reconhecimentos.descricao}
            </p>
          </Reveal>
          <Reveal className="mx-auto mt-12 max-w-[54rem]">
            <ol className="border-border bg-paper shadow-card divide-border divide-y overflow-hidden rounded-[1.25rem] border">
              {reconhecimentos.itens.map((r) => {
                const Icon = iconeReconhecimento[r.icone];
                return (
                  <li
                    key={r.titulo}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 px-5 py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-7"
                  >
                    <span className="border-gold/50 bg-gold/10 text-gold-deep flex size-11 shrink-0 items-center justify-center rounded-full border">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-gold-deep font-display mb-0.5 text-[0.8125rem] font-bold tracking-[0.12em] sm:hidden">
                        {r.ano}
                      </p>
                      <h3 className="text-navy text-[1.0625rem] leading-snug font-bold">
                        {r.titulo}
                      </h3>
                      <p className="text-muted-foreground mt-1 text-[0.9375rem] leading-[1.6]">
                        {r.descricao}
                      </p>
                    </div>
                    <p
                      className="text-gold-deep font-display hidden pt-0.5 text-lg font-extrabold sm:block"
                      aria-hidden="true"
                    >
                      {r.ano}
                    </p>
                  </li>
                );
              })}
            </ol>
            <div className="mt-9 flex justify-center">
              <Link to="/quem-somos/transparencia" className={glass("dark", "md")}>
                <FileText className="size-4" aria-hidden="true" />
                Acessar transparência
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Galeria */}
      <section
        className="bg-paper relative isolate overflow-hidden py-24 lg:py-28"
        aria-labelledby="galeria"
      >
        <StaffLines
          variant="arc"
          className="text-navy/10 absolute inset-x-0 top-0 -z-10 h-48 w-full"
        />
        <Rings
          count={4}
          className="text-teal/20 absolute -right-20 bottom-24 -z-10 hidden size-64 2xl:block"
        />
        <Strings className="text-gold-deep/25 absolute top-1/3 -left-10 -z-10 hidden h-72 2xl:block" />
        <Container>
          <Reveal className="mx-auto max-w-[53rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">
              {galeriaQuemSomos.identificacao}
            </Eyebrow>
            <h2 id="galeria" className={cn(secaoTitulo, "text-navy")}>
              {galeriaQuemSomos.titulo}
            </h2>
            <p className="text-muted-foreground mt-6 text-base leading-[1.75]">
              {galeriaQuemSomos.descricao}
            </p>
          </Reveal>
          <Reveal className="mx-auto mt-12 max-w-[68rem]">
            <FotosHistoricas />
            <ul className="border-border mt-10 grid gap-x-8 gap-y-7 border-t pt-9 sm:grid-cols-2 lg:grid-cols-4">
              {galeriaQuemSomos.areas.map((a) => (
                <li key={a.titulo}>
                  <span
                    className="bg-gold mb-3 block h-[3px] w-8 rounded-full"
                    aria-hidden="true"
                  />
                  <h3 className="text-navy font-display text-[0.8125rem] leading-[1.5] font-bold tracking-[0.1em] uppercase">
                    {a.titulo}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-[0.9375rem] leading-[1.6]">
                    {a.texto}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex justify-center">
              <Link to="/galeria" className={glass("dark", "md")}>
                <Images className="size-4" aria-hidden="true" />
                Acessar galeria de fotos
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaSection
        title={ctaQuemSomos.titulo}
        description={ctaQuemSomos.descricao}
        tom="lavender"
        acento="navy"
        layout="regencia"
      >
        <Link to="/projetos" className={glass("dark", "md")}>
          Conheça nossos projetos
        </Link>
        <Link to="/contato" className={glass("frost", "md")}>
          Fale conosco
        </Link>
      </CtaSection>
    </>
  );
}
