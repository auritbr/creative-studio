import { Fragment, useId, useState, type MouseEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import type { BlocoLegal, DocumentoLegal } from "@/content/legal/tipos";
import { LyreOutline, SoundWave, StaffLines, Strings } from "@/components/music/Shapes";
import { cn } from "@/lib/utils";
import { Container, glass } from "./ui";

const linkClass = "text-navy font-medium break-words underline underline-offset-4 hover:text-gold-deep";
const contato = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(\(\d{2}\)\s?\d{4,5}-\d{4})/g;

/** Torna clicáveis os e-mails (mailto:) e telefones (tel:) presentes no texto, sem alterá-lo. */
function comLinks(texto: string): ReactNode[] {
  const partes: ReactNode[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(contato)) {
    const inicio = m.index;
    if (inicio > ultimo) partes.push(texto.slice(ultimo, inicio));
    const valor = m[0];
    const href = m[1] ? `mailto:${valor}` : `tel:+55${valor.replace(/\D/g, "")}`;
    partes.push(
      <a key={inicio} href={href} className={linkClass}>
        {valor}
      </a>,
    );
    ultimo = inicio + valor.length;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return partes;
}

const corrido = "text-foreground/85 text-sm leading-[1.7] md:text-justify md:hyphens-auto";

function Bloco({ bloco }: { bloco: BlocoLegal }) {
  switch (bloco.tipo) {
    case "sub":
      return (
        <h4 id={bloco.id} tabIndex={-1} className="text-navy font-display mt-5 mb-2 scroll-mt-28 text-[0.9375rem] leading-snug font-semibold outline-hidden">
          {bloco.numero ? `${bloco.numero}. ` : ""}
          {bloco.titulo}
        </h4>
      );
    case "lista":
      return (
        <ul className={cn(corrido, "marker:text-navy/45 mt-3 list-disc space-y-1.5 pl-6 sm:pl-7")}>
          {bloco.itens.map((item, i) => (
            <li key={i} className="pl-1">
              {comLinks(item)}
            </li>
          ))}
        </ul>
      );
    case "dados":
      return (
        <dl className="text-foreground/85 mt-3 grid gap-x-6 gap-y-1.5 text-sm leading-[1.7] sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]">
          {bloco.itens.map((item) => (
            <Fragment key={item.rotulo}>
              <dt className="text-navy font-semibold">{item.rotulo}:</dt>
              <dd className="mb-1.5 break-words sm:mb-0">{comLinks(item.valor)}</dd>
            </Fragment>
          ))}
        </dl>
      );
    case "p": {
      const { texto, destaque, forte } = bloco;
      if (forte) return <p className="text-navy mt-3 text-sm leading-[1.7] font-semibold">{texto}</p>;
      return (
        <p className={cn(corrido, "mt-3")}>
          {destaque && texto.startsWith(destaque) ? (
            <>
              <strong className="text-navy font-semibold">{destaque}</strong>
              {comLinks(texto.slice(destaque.length))}
            </>
          ) : (
            comLinks(texto)
          )}
        </p>
      );
    }
  }
}

/** Índice recolhível, gerado a partir das seções cadastradas no documento. */
function Indice({ documento }: { documento: DocumentoLegal }) {
  const [aberto, setAberto] = useState(false);
  const painel = useId();

  function irPara(e: MouseEvent<HTMLAnchorElement>, id: string) {
    const alvo = document.getElementById(id);
    if (!alvo) return;
    e.preventDefault();
    setAberto(false);
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("a11y-motion");
    // Aguarda o índice recolher para que a posição final da seção já esteja correta.
    requestAnimationFrame(() => {
      alvo.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "start" });
      alvo.focus({ preventScroll: true });
    });
  }

  return (
    <div className="mt-5 print:hidden">
      <button
        type="button"
        aria-expanded={aberto}
        aria-controls={painel}
        onClick={() => setAberto((v) => !v)}
        className={glass("frost", "xs", "text-navy !rounded-[0.7rem] gap-1.5 px-3.5")}
      >
        Índice do documento
        <ChevronDown className={cn("size-3.5 transition-transform duration-300", aberto && "rotate-180")} aria-hidden="true" />
      </button>
      <nav
        id={painel}
        aria-label="Índice do documento"
        hidden={!aberto}
        className="animate-page-in border-border bg-offwhite mt-4 rounded-xl border px-4 py-4 text-left sm:px-6 sm:py-5"
      >
        <ol className="gap-x-10 text-[0.8125rem] leading-snug sm:columns-2">
          {documento.secoes.map((s) => (
            <li key={s.id} className="break-inside-avoid">
              <a
                href={`#${s.id}`}
                onClick={(e) => irPara(e, s.id)}
                className="text-navy hover:text-gold-deep block rounded-md py-1.5 underline-offset-4 hover:underline"
              >
                <span className="tabular-nums">{s.numero}.</span> {s.titulo}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

/**
 * Página de documento institucional: hero + folha branca única com cabeçalho documental,
 * índice recolhível e seções numeradas. Usada pela Política de Privacidade e pelos Termos de Uso.
 */
export function LegalDocument({ title, intro, documento }: { title: string; intro: string; documento: DocumentoLegal }) {
  return (
    <>
      <section className="bg-navy-deep text-paper relative isolate flex min-h-[26rem] items-end overflow-hidden lg:min-h-[30rem] print:hidden">
        <StaffLines flow className="text-gold/30 absolute inset-x-0 bottom-4 -z-10 h-56 w-full" />
        <LyreOutline className="text-gold/20 absolute top-28 right-[9%] -z-10 hidden h-72 lg:block" />
        <Strings className="text-steel/15 absolute top-0 -right-10 -z-10 hidden h-[115%] md:block" />
        <Container className="relative pt-40 pb-24 lg:pb-28">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-extrabold sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="text-paper/85 mt-7 max-w-2xl text-base sm:text-lg">{intro}</p>
          </div>
        </Container>
        <SoundWave className="text-offwhite absolute inset-x-0 -bottom-px" />
      </section>

      <section className="doc-area bg-offwhite px-4 pt-12 pb-16 sm:px-8 sm:pt-14">
        <article className="doc-sheet border-border bg-paper relative mx-auto w-full max-w-[62rem] rounded-[0.875rem] border px-5 py-8 sm:px-10 sm:py-11 lg:px-14 lg:py-14">
          <div aria-hidden="true" className="absolute -top-px left-5 flex h-1 w-[6.25rem] overflow-hidden rounded-b-sm sm:left-10 lg:left-14 print:hidden">
            <span className="bg-navy flex-[5]" />
            <span className="bg-gold flex-[3]" />
            <span className="bg-bordeaux flex-[2]" />
          </div>

          <header className="text-center">
            <h2 className="text-navy mx-auto max-w-[34rem] text-[1.3125rem] leading-[1.25] font-extrabold tracking-[0.01em] text-balance uppercase sm:text-[1.5625rem]">
              {documento.titulo}
            </h2>
            <p className="text-navy mt-5 text-[0.8125rem] font-semibold sm:text-[0.84375rem]">{documento.instituicao}</p>
            <p className="text-muted-foreground mt-1.5 text-[0.8125rem]">{documento.cnpj}</p>
            <p className="text-muted-foreground mt-4 text-[0.8125rem]">{documento.atualizacao}</p>
            <Indice documento={documento} />
          </header>

          <hr className="border-border mt-7 mb-8" />

          {documento.secoes.map((secao) => (
            <section key={secao.id} aria-labelledby={secao.id} className="mt-8 first-of-type:mt-0">
              <h3 id={secao.id} tabIndex={-1} className="text-navy scroll-mt-28 text-[1.0625rem] leading-snug font-bold sm:text-[1.09375rem] outline-hidden">
                {secao.numero}. {secao.titulo}
              </h3>
              <div aria-hidden="true" className="bg-gold mt-2.5 mb-3.5 h-0.5 w-10" />
              {secao.blocos.map((bloco, i) => (
                <Bloco key={i} bloco={bloco} />
              ))}
            </section>
          ))}

          {documento.encerramento.length ? (
            <footer className="border-border text-muted-foreground mt-10 border-t pt-6 text-center text-[0.8125rem] leading-relaxed">
              {documento.encerramento.map((linha, i) => (
                <p key={linha} className={i === 0 ? "text-navy font-semibold" : undefined}>
                  {linha}
                </p>
              ))}
            </footer>
          ) : null}
        </article>
      </section>
    </>
  );
}
