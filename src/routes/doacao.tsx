import { useEffect, useRef, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Drum,
  FileCheck2,
  FileText,
  GraduationCap,
  Landmark,
  Music2,
  ShieldCheck,
  Shirt,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { dadosBancariosTexto, dadosDoacao, paginaDoacao, type IconeDestino } from "@/content/doacao";
import { copiarTexto } from "@/lib/copiar";
import { seo } from "@/lib/seo";
import { BatonSweep, BellFlare, Eyebrow, Frequencies, HornCoil, LyreOutline, Rings, StaffLines, Strings } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/doacao")({
  head: () => ({
    meta: [...seo(paginaDoacao.seo.titulo, paginaDoacao.seo.descricao), { property: "og:url", content: "/doacao" }],
    links: [{ rel: "canonical", href: "/doacao" }],
  }),
  component: DoacaoPage,
});

const secao = "py-14 lg:py-[4.5rem]";
const rotulo = "text-muted-foreground text-[0.8125rem] leading-tight font-medium";
const nota = "text-muted-foreground text-[0.8125rem] leading-relaxed";

function Cabecalho({ id, identificacao, titulo, descricao }: { id: string; identificacao: string; titulo: string; descricao?: string }) {
  return (
    <Reveal className="mx-auto max-w-[52rem] text-center">
      <Eyebrow className="text-gold-deep mb-4 justify-center tracking-[0.18em]">{identificacao}</Eyebrow>
      <h2 id={id} className="text-navy text-[1.625rem] leading-[1.25] font-bold text-balance sm:text-[1.875rem] lg:text-[2rem]">
        {titulo}
      </h2>
      {descricao ? <p className="text-muted-foreground mx-auto mt-4 max-w-[46rem] text-base leading-[1.7]">{descricao}</p> : null}
    </Reveal>
  );
}

/** Símbolo do Pix (traço único, na cor do texto). */
function PixGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M5.283 18.36a3.505 3.505 0 0 0 2.493-1.032l3.6-3.6a.684.684 0 0 1 .946 0l3.613 3.613a3.504 3.504 0 0 0 2.493 1.032h.71l-4.56 4.56a3.647 3.647 0 0 1-5.156 0L4.85 18.36ZM18.428 5.627a3.505 3.505 0 0 0-2.493 1.032l-3.613 3.614a.67.67 0 0 1-.946 0l-3.6-3.6A3.505 3.505 0 0 0 5.283 5.64h-.434l4.573-4.572a3.646 3.646 0 0 1 5.156 0l4.559 4.559ZM1.068 9.422 3.79 6.699h1.492a2.483 2.483 0 0 1 1.744.722l3.6 3.6a1.73 1.73 0 0 0 2.443 0l3.614-3.613a2.482 2.482 0 0 1 1.744-.723h1.767l2.737 2.737a3.646 3.646 0 0 1 0 5.156l-2.736 2.736h-1.768a2.482 2.482 0 0 1-1.744-.722l-3.613-3.613a1.77 1.77 0 0 0-2.444 0l-3.6 3.6a2.483 2.483 0 0 1-1.744.722H3.791l-2.723-2.723a3.646 3.646 0 0 1 0-5.156" />
    </svg>
  );
}

/**
 * Botão de cópia: a confirmação só aparece depois que a cópia deu certo.
 * Se falhar, mostra o texto em um campo selecionável para cópia manual.
 */
function BotaoCopiar({ texto, rotuloBotao, confirmacao, linhas = 1 }: { texto: string; rotuloBotao: string; confirmacao: string; linhas?: number }) {
  const [estado, setEstado] = useState<"inicial" | "copiado" | "erro">("inicial");
  const timer = useRef<number | null>(null);
  useEffect(() => () => void (timer.current !== null && window.clearTimeout(timer.current)), []);

  async function copiar() {
    const ok = await copiarTexto(texto);
    if (timer.current !== null) window.clearTimeout(timer.current);
    setEstado(ok ? "copiado" : "erro");
    if (ok) timer.current = window.setTimeout(() => setEstado("inicial"), 3000);
  }

  return (
    <div>
      <button type="button" onClick={copiar} className={glass("dark", "sm", "w-full")}>
        {estado === "copiado" ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {rotuloBotao}
      </button>
      <p role="status" aria-live="polite" className={cn("text-teal mt-1.5 flex items-center justify-center gap-1.5 text-[0.8125rem] font-semibold", estado !== "copiado" && "sr-only")}>
        {estado === "copiado" ? (
          <>
            <Check className="size-3.5" aria-hidden="true" />
            {confirmacao}
          </>
        ) : null}
      </p>
      {estado === "erro" ? (
        <div role="alert" className="mt-2">
          <p className="text-bordeaux text-[0.8125rem] leading-snug font-medium">{paginaDoacao.doacoes.erroCopia}</p>
          <textarea
            readOnly
            rows={linhas}
            value={texto}
            aria-label={`${rotuloBotao}: texto para cópia manual`}
            onFocus={(e) => e.currentTarget.select()}
            className="border-border bg-offwhite text-navy mt-2 w-full resize-none rounded-lg border px-3 py-2 font-mono text-sm break-all"
          />
        </div>
      ) : null}
    </div>
  );
}

const cardDoacao = "border-border bg-paper shadow-card rounded-[1.25rem] border p-[1.375rem] sm:p-6";

function TituloCard({ icone, titulo, descricao, id }: { icone: ReactNode; titulo: string; descricao: string; id: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="bg-offwhite text-navy border-navy/10 flex size-10 shrink-0 items-center justify-center rounded-xl border" aria-hidden="true">
        {icone}
      </span>
      <div>
        <h3 id={id} className="text-navy text-xl leading-tight font-bold">
          {titulo}
        </h3>
        <p className="text-muted-foreground mt-1 text-[0.9375rem] leading-snug">{descricao}</p>
      </div>
    </div>
  );
}

function CardPix() {
  const t = paginaDoacao.doacoes.pix;
  const { pix, beneficiario, cnpj } = dadosDoacao;
  return (
    <article className={cardDoacao} aria-labelledby="pix-titulo">
      <TituloCard id="pix-titulo" icone={<PixGlyph className="text-teal size-5" />} titulo={t.titulo} descricao={t.descricao} />

      {pix.qrCode ? (
        <div className="border-navy/10 mt-5 border-t pt-5 text-center">
          {/* QR Code oficial: sem filtros, recortes ou elementos sobrepostos. */}
          <div className="border-border mx-auto w-fit rounded-xl border bg-white p-3">
            <img src={pix.qrCode.src} alt={pix.qrCode.alt} width={264} height={264} decoding="async" className="block size-[11.5rem]" />
          </div>
          <p className="text-muted-foreground mt-3 text-sm">{t.orientacaoQr}</p>
        </div>
      ) : null}

      <div className="border-navy/10 mt-5 border-t pt-5">
        <p className={rotulo}>{t.rotuloChave}</p>
        <p className="border-border bg-offwhite text-navy mt-1.5 rounded-lg border px-3.5 py-2.5 text-base font-semibold tracking-wide">{cnpj}</p>
        <div className="mt-2.5">
          <BotaoCopiar texto={pix.chave} rotuloBotao={t.botaoChave} confirmacao={t.confirmacaoChave} />
        </div>
      </div>

      <div className="border-navy/10 mt-5 border-t pt-5">
        <p className={rotulo}>{t.rotuloCopiaECola}</p>
        <p className={cn(nota, "mt-1.5")}>{t.orientacaoCopiaECola}</p>
        <div className="mt-2.5">
          <BotaoCopiar texto={pix.copiaECola} rotuloBotao={t.botaoCopiaECola} confirmacao={t.confirmacaoCopiaECola} linhas={3} />
        </div>
      </div>

      <div className="border-navy/10 mt-5 border-t pt-5">
        <p className={rotulo}>{t.rotuloBeneficiario}</p>
        <p className="text-navy mt-1.5 text-[0.9375rem] leading-snug font-semibold">{beneficiario}</p>
        <p className="text-navy/85 mt-0.5 text-sm">CNPJ: {cnpj}</p>
        <p className={cn(nota, "mt-2.5")}>{t.orientacaoBeneficiario}</p>
      </div>
    </article>
  );
}

function CardTransferencia() {
  const t = paginaDoacao.doacoes.transferencia;
  const { banco, razaoSocialBancaria, cnpj } = dadosDoacao;
  const dt = rotulo;
  const dd = "text-navy mt-1 text-[0.9375rem] leading-snug font-semibold break-words";
  const linha = "border-navy/10 border-t py-3";
  return (
    <article className={cardDoacao} aria-labelledby="transferencia-titulo">
      <TituloCard id="transferencia-titulo" icone={<Landmark className="size-5" strokeWidth={1.7} />} titulo={t.titulo} descricao={t.descricao} />
      <dl className="mt-5">
        <div className={linha}>
          <dt className={dt}>Banco</dt>
          <dd className={dd}>{banco.banco}</dd>
        </div>
        <div className={cn(linha, "grid grid-cols-2 gap-4")}>
          <div>
            <dt className={dt}>Agência</dt>
            <dd className={dd}>{banco.agencia}</dd>
          </div>
          <div>
            <dt className={dt}>Conta</dt>
            <dd className={dd}>{banco.conta}</dd>
          </div>
        </div>
        <div className={linha}>
          <dt className={dt}>Tipo de conta</dt>
          <dd className={dd}>{banco.tipoConta}</dd>
        </div>
        <div className={linha}>
          <dt className={dt}>Razão Social</dt>
          <dd className={dd}>{razaoSocialBancaria}</dd>
        </div>
        <div className={cn(linha, "border-b")}>
          <dt className={dt}>CNPJ</dt>
          <dd className={dd}>{cnpj}</dd>
        </div>
      </dl>
      <div className="mt-4">
        <BotaoCopiar texto={dadosBancariosTexto()} rotuloBotao={t.botao} confirmacao={t.confirmacao} linhas={6} />
      </div>
      <p className={cn(nota, "mt-2.5")}>{t.orientacao}</p>
    </article>
  );
}

const iconesDestino: Record<IconeDestino, LucideIcon> = {
  formacao: GraduationCap,
  instrumentos: Drum,
  sede: Warehouse,
  materiais: BookOpen,
  uniformes: Shirt,
  projetos: Music2,
};

/** Detalhe de linha próprio de cada card de destinação, sempre no canto, atrás do texto. */
function ArteDestino({ i }: { i: number }) {
  const c = "absolute -z-10";
  if (i === 0) return <LyreOutline className={cn(c, "text-navy/12 -right-5 -bottom-8 h-28")} />;
  if (i === 1) return <BellFlare className={cn(c, "text-gold-deep/25 -right-2 bottom-0 h-24")} />;
  if (i === 2) return <Rings count={3} className={cn(c, "text-navy/12 -top-10 -right-10 size-32")} />;
  if (i === 3) return <StaffLines variant="arc" className={cn(c, "text-navy/12 inset-x-0 bottom-1 h-14 w-full")} />;
  if (i === 4) return <Strings className={cn(c, "text-gold-deep/25 -right-4 -bottom-6 h-28")} />;
  return <HornCoil className={cn(c, "text-navy/12 -right-8 -bottom-10 size-32")} />;
}

function DoacaoPage() {
  const { hero, apresentacao, destinacao, doacoes, parcerias, transparencia, cta } = paginaDoacao;
  return (
    <>
      <PageHero eyebrow={hero.identificacao} title={hero.titulo} description={<p>{hero.descricao}</p>} image={hero.foto} />

      {/* Apresentação institucional */}
      <section className={cn("bg-paper relative isolate overflow-hidden", secao)} aria-labelledby="apresentacao-doacao">
        <LyreOutline className="text-navy/15 absolute top-1/2 -left-14 -z-10 hidden h-72 -translate-y-1/2 xl:block 2xl:left-8" />
        <BatonSweep className="text-gold-deep/35 absolute top-1/2 -right-20 -z-10 hidden h-44 -translate-y-1/2 xl:block 2xl:right-4" />
        <Container>
          <Cabecalho id="apresentacao-doacao" identificacao={apresentacao.identificacao} titulo={apresentacao.titulo} />
          <Reveal delay={100} className="text-foreground/85 mx-auto mt-8 max-w-[54rem] space-y-4 text-center text-base leading-[1.7]">
            {apresentacao.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Destinação das doações */}
      <section className={cn("bg-offwhite relative isolate overflow-hidden", secao)} aria-labelledby="destinacao">
        <StaffLines flow className="text-navy/10 absolute inset-x-0 top-10 -z-10 h-56 w-full" />
        <Container>
          <Cabecalho id="destinacao" identificacao={destinacao.identificacao} titulo={destinacao.titulo} descricao={destinacao.descricao} />
          <div className="mx-auto mt-9 grid max-w-[66rem] gap-[1.125rem] sm:grid-cols-2 lg:grid-cols-3">
            {destinacao.itens.map((item, i) => {
              const Icone = iconesDestino[item.icone];
              return (
                <Reveal key={item.titulo} delay={i * 60} className="h-full">
                  <article className="border-border bg-paper relative isolate flex h-full flex-col overflow-hidden rounded-2xl border p-5">
                    <ArteDestino i={i} />
                    <span className="bg-offwhite text-navy border-navy/10 flex size-10 items-center justify-center rounded-xl border" aria-hidden="true">
                      <Icone className="size-[1.375rem]" strokeWidth={1.6} />
                    </span>
                    <h3 className="text-navy mt-3.5 text-[1.0625rem] leading-snug font-bold">{item.titulo}</h3>
                    <p className="text-muted-foreground mt-1.5 text-[0.9375rem] leading-[1.6]">{item.descricao}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Doações: Pix e transferência bancária */}
      <section id={doacoes.secao} className={cn("bg-paper relative isolate scroll-mt-24 overflow-hidden", secao)} aria-labelledby="doacoes-titulo">
        <Frequencies count={14} className="text-gold-deep/30 absolute top-24 left-6 -z-10 hidden h-20 2xl:block" />
        <Strings className="text-navy/12 absolute right-4 bottom-10 -z-10 hidden h-64 2xl:block" />
        <Container>
          <Cabecalho id="doacoes-titulo" identificacao={doacoes.identificacao} titulo={doacoes.titulo} descricao={doacoes.descricao} />
          <div className="mx-auto mt-9 grid max-w-[61rem] items-start gap-[1.375rem] md:grid-cols-2">
            <Reveal>
              <CardPix />
            </Reveal>
            <Reveal delay={100}>
              <CardTransferencia />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Parcerias e incentivo à cultura */}
      <section className={cn("bg-offwhite relative overflow-hidden", secao)} aria-labelledby="parcerias">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow className="text-gold-deep mb-4 tracking-[0.18em]">{parcerias.identificacao}</Eyebrow>
            <h2 id="parcerias" className="text-navy text-[1.625rem] leading-[1.25] font-bold text-balance sm:text-[1.875rem] lg:text-[2rem]">
              {parcerias.titulo}
            </h2>
            <div className="text-foreground/85 mt-6 space-y-4 text-base leading-[1.7]">
              {parcerias.paragrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link to="/contato" className={glass("dark", "md", "mt-7")}>
              {parcerias.botao}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={120} className="relative isolate mx-auto w-full max-w-[34rem] py-5 lg:max-w-none">
            <StaffLines className="text-navy/20 absolute inset-x-[-5%] bottom-[-0.75rem] -z-10 h-40 w-[110%]" />
            <Rings count={3} className="text-gold-deep/50 absolute -top-4 -right-6 -z-10 size-32" />
            <img
              src={parcerias.foto.src}
              alt={parcerias.foto.alt}
              loading="lazy"
              decoding="async"
              className="shadow-card aspect-[3/2] w-full rounded-[1.5rem] object-cover"
            />
            <span className="absolute bottom-2 left-6 flex h-1 w-24 overflow-hidden rounded-full" aria-hidden="true">
              <span className="bg-navy flex-[2]" />
              <span className="bg-gold flex-1" />
              <span className="bg-bordeaux flex-1" />
            </span>
          </Reveal>
        </Container>
      </section>

      {/* Transparência */}
      <section className="bg-paper py-14 lg:py-16" aria-labelledby="transparencia-doacao">
        <Container>
          <Reveal className="mx-auto max-w-[64rem]">
            <div className="border-border bg-offwhite/60 shadow-card relative isolate grid gap-5 overflow-hidden rounded-[1.25rem] border p-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-7">
              <StaffLines variant="rise" className="text-navy/8 absolute right-0 bottom-0 -z-10 hidden h-full w-1/2 md:block" />
              <span className="bg-paper text-navy border-navy/8 flex size-14 items-center justify-center rounded-2xl border" aria-hidden="true">
                <FileCheck2 className="size-7" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-gold-deep font-display flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  {transparencia.identificacao}
                </p>
                <h2 id="transparencia-doacao" className="text-navy mt-2.5 text-2xl leading-tight font-extrabold sm:text-[1.625rem]">
                  {transparencia.titulo}
                </h2>
                <div className="text-muted-foreground mt-2.5 max-w-2xl space-y-2 text-[0.9375rem] leading-relaxed">
                  {transparencia.paragrafos.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <Link to="/quem-somos/transparencia" className={glass("dark", "md", "justify-self-start md:justify-self-end")}>
                <FileText className="size-4" aria-hidden="true" />
                {transparencia.botao}
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaSection title={cta.titulo} description={cta.descricao} tom="navy" acento="gold" layout="campana">
        <Link to="/doacao" hash={doacoes.secao} className={glass("gold", "md")}>
          {cta.botaoDoacao}
        </Link>
        <Link to="/contato" className={glass("light", "md")}>
          {cta.botaoContato}
        </Link>
      </CtaSection>
    </>
  );
}
