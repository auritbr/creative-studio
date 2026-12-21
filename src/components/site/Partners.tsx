import { Handshake } from "lucide-react";
import { parceiros, parceirosDemonstrativos, type Parceiro } from "@/content/site";
import { secaoParceiros } from "@/content/home";
import { LyreMark } from "@/components/music/Shapes";
import { Container, Reveal } from "./ui";

const card =
  "border-navy/12 bg-paper flex h-[8.25rem] w-[calc(50%-0.5rem)] items-center justify-center rounded-[1.125rem] border p-5 sm:w-[13.5rem] sm:p-6";

function Logo({ parceiro }: { parceiro: Parceiro }) {
  const img = <img src={parceiro.logo} alt={parceiro.nome} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />;
  return (
    <li className={card}>
      {parceiro.url ? (
        <a href={parceiro.url} target="_blank" rel="noopener noreferrer" className="flex size-full items-center justify-center">
          {img}
        </a>
      ) : (
        img
      )}
    </li>
  );
}

/** Parceiros e realizadores em grupos. Grupos sem logotipos oficiais ficam ocultos (ou demonstrativos, durante o desenvolvimento). */
export function Partners() {
  const grupos = parceiros.filter((g) => g.itens.length > 0 || parceirosDemonstrativos);
  if (grupos.length === 0) return null;
  return (
    <section className="bg-paper py-20 lg:py-24" aria-labelledby="parceiros-titulo">
      <Container>
        <Reveal className="mx-auto max-w-[50rem] text-center">
          <p className="text-gold-deep font-display flex items-center justify-center gap-2 text-xs font-bold tracking-[0.22em] uppercase">
            <Handshake className="size-4" aria-hidden="true" />
            {secaoParceiros.selo}
          </p>
          <h2 id="parceiros-titulo" className="text-navy mt-5 text-4xl font-extrabold sm:text-5xl">
            {secaoParceiros.titulo}
          </h2>
          <p className="text-muted-foreground mt-5 text-base">{secaoParceiros.descricao}</p>
        </Reveal>

        {grupos.map((grupo) => (
          <Reveal key={grupo.id} className="mt-12">
            <h3 className="text-muted-foreground font-display text-center text-[0.8125rem] font-semibold tracking-[0.24em] uppercase">
              {grupo.titulo}
            </h3>
            {grupo.itens.length > 0 ? (
              <ul className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-5">
                {grupo.itens.map((p) => (
                  <Logo key={p.nome} parceiro={p} />
                ))}
              </ul>
            ) : (
              <ul className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-5" aria-label="Espaços reservados para logotipos oficiais">
                {[0, 1, 2, 3].map((i) => (
                  <li key={i} className={card}>
                    <span className="text-navy/35 flex flex-col items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
                      <LyreMark className="h-7 w-auto" />
                      Logotipo
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
