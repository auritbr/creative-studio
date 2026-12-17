import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { fotos, instrumentos } from "@/content/images";
import { categoriasEquipe, equipe, naipes, type NaipeId } from "@/content/team";
import { seo } from "@/lib/seo";
import { Eyebrow, Rings, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, corFundo, comParametro, glass, texto } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { TeamCard } from "@/components/site/TeamCard";
import { CtaSection } from "@/components/site/CtaSection";

const descricao =
  "Conheça as pessoas que fazem parte da Lira Santa Rita de Viçosa e contribuem para o desenvolvimento de suas atividades musicais, culturais e institucionais.";

export const Route = createFileRoute("/quem-somos/equipe")({
  validateSearch: (s: Record<string, unknown>): { naipe?: string } => {
    const naipe = texto(s["naipe"]);
    return naipe ? { naipe } : {};
  },
  head: () => ({ meta: seo("Nossa Equipe", descricao) }),
  component: Equipe,
});

function Equipe() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const naipe = naipes.find((n) => n.id === search.naipe) ?? naipes[0];
  const musicos = equipe.filter((i) => i.categoria === "musicos" && i.naipe === (naipe.id as NaipeId));
  const inst = instrumentos[naipe.instrumento];

  return (
    <>
      <PageHero eyebrow="Quem Somos" title="Nossa Equipe" description={<p>{descricao}</p>} image={fotos.saxofones} />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <p className="border-gold bg-offwhite text-muted-foreground max-w-3xl rounded-r-2xl border-l-2 p-5 text-sm">
            Os cards abaixo são espaços reservados com imagens ilustrativas. Os nomes, cargos e fotografias oficiais dos
            integrantes serão publicados pela instituição.
          </p>
          {categoriasEquipe.map((cat) => {
            const lista = equipe.filter((i) => i.categoria === cat.id);
            if (lista.length === 0) return null;
            return (
              <div key={cat.id} className="mt-20 first:mt-0">
                <Reveal className="flex items-end gap-6">
                  <h2 className="text-navy text-3xl font-extrabold sm:text-4xl">{cat.titulo}</h2>
                  <span className="bg-gold mb-3 hidden h-px flex-1 sm:block" aria-hidden="true" />
                </Reveal>
                <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
                  {lista.map((i, idx) => (
                    <li key={idx}>
                      <Reveal delay={idx * 80} className="h-full">
                        <TeamCard integrante={i} index={idx} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Container>
      </section>

      {/* Músicos por naipe */}
      <section className="bg-offwhite relative overflow-hidden py-24 lg:py-32" aria-labelledby="musicos">
        <Container>
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Naipes</Eyebrow>
            <h2 id="musicos" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Nossos músicos
            </h2>
          </Reveal>

          <div role="group" aria-label="Filtrar músicos por naipe" className="mt-10 flex flex-wrap gap-2">
            {naipes.map((n) => {
              const ativo = n.id === naipe.id;
              return (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() =>
                    void navigate({ to: ".", search: (prev) => comParametro(prev, "naipe", n.id), replace: true, resetScroll: false })
                  }
                  className={glass(ativo ? "dark" : "frost", "sm")}
                >
                  {n.titulo}
                </button>
              );
            })}
          </div>

          <div key={naipe.id} className="animate-page-in mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className={cn("absolute inset-[10%] rounded-full", corFundo[naipe.cor])} />
              <Rings className="text-navy/25 absolute inset-0 size-full" count={2} />
              <div className="absolute inset-y-0 left-[18%] flex gap-3" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="bg-navy/25 block h-full w-px" />
                ))}
              </div>
              <img src={inst.src} alt={inst.alt} loading="lazy" decoding="async" className="animate-drift absolute inset-0 size-full object-contain drop-shadow-2xl" />
            </div>
            <div>
              <h3 className="text-navy text-3xl font-extrabold sm:text-4xl">{naipe.titulo}</h3>
              <p className="text-muted-foreground mt-4 max-w-lg text-base sm:text-lg">{naipe.texto}</p>
              <StaffLines className="text-navy/25 mt-6 h-20 w-full max-w-lg" />
              <p className="text-navy font-display mt-2 text-sm font-bold">
                {musicos.length} {musicos.length === 1 ? "espaço reservado" : "espaços reservados"} neste naipe
              </p>
            </div>
          </div>

          <ul key={`lista-${naipe.id}`} className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {musicos.map((i, idx) => (
              <li key={idx}>
                <TeamCard integrante={i} index={idx + 1} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaSection
        title="Uma história construída por meio da música."
        description="Conheça a trajetória da Lira Santa Rita de Viçosa e os projetos que essas pessoas ajudam a realizar."
        tom="graphite"
        acento="steel"
        instrumento="saxofone"
        layout="circulo"
        foto={fotos.metais}
      >
        <Link to="/quem-somos" className={glass("gold", "lg")}>
          Conheça nossa história
        </Link>
        <Link to="/projetos" className={glass("light", "lg")}>
          Conheça nossos projetos
        </Link>
      </CtaSection>
    </>
  );
}
