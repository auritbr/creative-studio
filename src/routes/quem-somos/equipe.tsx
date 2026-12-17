import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { fotos } from "@/content/images";
import { categoriasEquipe, equipe } from "@/content/team";
import { seo } from "@/lib/seo";
import { Eyebrow } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { TeamCard, gradeEquipe } from "@/components/site/TeamCard";
import { CtaSection } from "@/components/site/CtaSection";

const descricao =
  "Conheça as pessoas que fazem parte da Lira Santa Rita de Viçosa e contribuem para o desenvolvimento de suas atividades musicais, culturais e institucionais.";

export const Route = createFileRoute("/quem-somos/equipe")({
  head: () => ({ meta: seo("Nossa Equipe", descricao) }),
  component: Equipe,
});

function Equipe() {
  return (
    <>
      <PageHero eyebrow="Quem Somos" title="Nossa Equipe" description={<p>{descricao}</p>} image={fotos.saxofones} />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          {categoriasEquipe.map((cat) => {
            const lista = equipe.filter((i) => i.categoria === cat.id);
            if (lista.length === 0) return null;
            return (
              <div key={cat.id} className="mt-16 first:mt-0 lg:mt-20">
                <Reveal>
                  <Eyebrow className="text-gold-deep mb-3">Equipe</Eyebrow>
                  <h2 className="text-navy text-3xl font-extrabold sm:text-4xl">{cat.titulo}</h2>
                  {cat.descricao ? <p className="text-muted-foreground mt-3 max-w-2xl text-base">{cat.descricao}</p> : null}
                  <span className="bg-navy/15 mt-6 block h-px w-full" aria-hidden="true" />
                </Reveal>
                <ul className={cn(gradeEquipe, "mt-8")}>
                  {lista.map((i, idx) => (
                    <li key={idx}>
                      <Reveal delay={idx * 80}>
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

      <CtaSection
        title="Uma história construída por meio da música."
        description="Conheça a trajetória da Lira Santa Rita de Viçosa e os projetos que essas pessoas ajudam a realizar."
        tom="graphite"
        acento="steel"
        layout="orquestra"
      >
        <Link to="/quem-somos" className={glass("gold", "md")}>
          Conheça nossa história
        </Link>
        <Link to="/projetos" className={glass("light", "md")}>
          Conheça nossos projetos
        </Link>
      </CtaSection>
    </>
  );
}
