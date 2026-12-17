import { parceiros } from "@/content/site";
import { Eyebrow, OrchestraDots } from "@/components/music/Shapes";
import { Container, Reveal } from "./ui";

/** Seção preparada para os logotipos oficiais de parceiros e apoiadores. */
export function Partners({ projeto, title = "Parceiros e apoiadores" }: { projeto?: string; title?: string }) {
  const lista = projeto ? parceiros.filter((p) => p.projetos?.includes(projeto)) : parceiros;
  return (
    <section className="bg-paper py-20 lg:py-24" aria-labelledby="parceiros-titulo">
      <Container>
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow className="text-gold-deep mb-4">Quem caminha junto</Eyebrow>
            <h2 id="parceiros-titulo" className="text-navy text-3xl font-extrabold sm:text-4xl">
              {title}
            </h2>
          </div>
          <OrchestraDots className="text-steel h-16 w-32" />
        </Reveal>
        {lista.length > 0 ? (
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {lista.map((p) => (
              <li key={p.nome} className="border-border flex h-28 items-center justify-center rounded-3xl border p-5">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    <img src={p.logo} alt={p.nome} loading="lazy" className="max-h-16 w-auto object-contain" />
                  </a>
                ) : (
                  <img src={p.logo} alt={p.nome} loading="lazy" className="max-h-16 w-auto object-contain" />
                )}
              </li>
            ))}
          </ul>
        ) : (
          <>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <li
                  key={i}
                  className="border-navy/20 text-navy/45 flex h-28 items-center justify-center rounded-full border border-dashed text-xs font-semibold tracking-[0.14em] uppercase"
                >
                  Logotipo
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-6 text-sm">
              Espaço reservado para os logotipos oficiais de parceiros, apoiadores e instituições.
            </p>
          </>
        )}
      </Container>
    </section>
  );
}
