import { Drum, ExternalLink, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { inscricoes, type IconeModalidade } from "@/content/home";
import { BatonSweep, BellFlare, Frequencies, LyreOutline, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "./ui";

const tracoIcone = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Instrumento de sopro (campânula, tubo e pistões), em traço fino. */
function IconeSopro({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} {...tracoIcone}>
      <path d="M2.5 12h11.5c2.6 0 5-1.5 7.5-4.5v9c-2.5-3-4.9-4.5-7.5-4.5" />
      <path d="M6 12v3.500a2 2 0 0 0 2 2h3.500a2 2 0 0 0 2-2V12" />
      <path d="M8 9.500V12M10.5 9.500V12" />
    </svg>
  );
}

/** Flauta doce (corpo, bocal e orifícios), em traço fino. */
function IconeFlauta({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} {...tracoIcone}>
      <path d="M4.2 17.2 17.6 3.800l2.6 2.600L6.8 19.800a1.84 1.840 0 0 1-2.6-2.600Z" />
      <path d="M15.3 6.100l2.6 2.6" />
      <path d="M12.6 10.400h.010M10.4 12.600h.010M8.2 14.800h.01" strokeWidth={2.2} />
    </svg>
  );
}

const icones: Record<IconeModalidade, (p: { className?: string }) => ReactNode> = {
  sopro: IconeSopro,
  flauta: IconeFlauta,
  percussao: ({ className }) => <Drum className={className} strokeWidth={1.6} aria-hidden="true" />,
};

/** Card de inscrições abertas da página inicial. Oculto quando `inscricoes.ativo` é false. */
export function Inscricoes() {
  if (!inscricoes.ativo) return null;
  return (
    <section className="bg-paper pt-10 lg:pt-12" aria-labelledby="inscricoes-titulo">
      <Container>
        <Reveal className="mx-auto max-w-[70rem]">
          <div className="bg-gold text-navy border-gold-deep/30 shadow-card relative isolate overflow-hidden rounded-[1.375rem] border px-5 py-8 text-center sm:px-8 lg:px-9 lg:py-9">
            {/* Composição própria, sempre atrás do conteúdo e nas extremidades. */}
            <StaffLines flow className="text-navy/15 absolute inset-x-0 top-3 -z-10 h-32 w-full" />
            <StaffLines variant="rise" className="text-navy/12 absolute inset-x-0 bottom-0 -z-10 h-28 w-full" />
            <LyreOutline className="text-navy/20 absolute -bottom-10 -left-8 -z-10 hidden h-56 sm:block lg:left-2" />
            <BellFlare className="text-navy/20 absolute top-0 right-0 -z-10 hidden h-44 sm:block" />
            <BatonSweep className="text-navy/15 absolute right-6 -bottom-4 -z-10 hidden h-28 lg:block" />
            <Frequencies count={12} className="text-navy/20 absolute top-6 left-6 -z-10 hidden h-12 lg:block" />

            <h2 id="inscricoes-titulo" className="text-[1.75rem] leading-[1.2] font-bold text-balance sm:text-[2rem]">
              {inscricoes.titulo}
            </h2>
            <p className="text-navy/90 mx-auto mt-3 max-w-[47rem] text-base leading-[1.6]">{inscricoes.descricao}</p>

            <ul className="mx-auto mt-6 grid max-w-[58rem] gap-3.5 text-left sm:grid-cols-3">
              {inscricoes.modalidades.map((m) => {
                const Icone = icones[m.icone];
                return (
                  <li key={m.nome} className="border-navy/15 bg-paper/35 flex items-center gap-3 rounded-2xl border px-4 py-3.5 backdrop-blur-sm sm:flex-col sm:items-start sm:gap-2.5 lg:flex-row lg:items-center lg:gap-3">
                    <span className="bg-paper/60 border-navy/10 flex size-10 shrink-0 items-center justify-center rounded-xl border" aria-hidden="true">
                      <Icone className="size-[1.375rem]" />
                    </span>
                    <span className="min-w-0">
                      <span className="font-display block text-[0.9375rem] leading-snug font-bold">{m.nome}</span>
                      <span className="text-navy/85 mt-0.5 block text-sm font-medium">{m.faixaEtaria}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex items-start justify-center gap-1.5 text-sm leading-snug font-medium">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="sr-only">{inscricoes.rotuloLocal}: </span>
                {inscricoes.endereco}
              </span>
            </p>
            <a href={inscricoes.link} target="_blank" rel="noopener noreferrer" className={glass("dark", "lg", "mt-4 px-6")}>
              {inscricoes.botao}
              <ExternalLink className="size-4" aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
