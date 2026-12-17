import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { fotos } from "@/content/images";
import { apresentacaoEquipe, categoriasEquipe, equipe } from "@/content/team";
import { seo } from "@/lib/seo";
import { BatonSweep, Eyebrow, LyreOutline, StaffLines } from "@/components/music/Shapes";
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

      {/* Apresentação institucional */}
      <section className="bg-offwhite relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="equipe-apresentacao">
        <StaffLines variant="arc" className="text-navy/10 absolute inset-x-0 top-0 -z-10 h-48 w-full" />
        <BatonSweep className="text-gold-deep/35 absolute bottom-8 -left-20 -z-10 hidden h-40 lg:block 2xl:left-4 2xl:h-52" />
        <LyreOutline className="text-navy/15 absolute top-14 -right-10 -z-10 hidden h-64 lg:block xl:right-6" />
        <Container>
          <Reveal className="mx-auto max-w-[53rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">{apresentacaoEquipe.selo}</Eyebrow>
            <h2 id="equipe-apresentacao" className="text-navy text-4xl font-extrabold text-balance sm:text-5xl">
              {apresentacaoEquipe.titulo}
            </h2>
            <div className="text-muted-foreground mt-8 space-y-6 text-base leading-relaxed">
              {apresentacaoEquipe.paragrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper py-20 lg:py-24">
        <Container>
          {categoriasEquipe.map((cat) => {
            const lista = equipe.filter((i) => i.categoria === cat.id);
            if (lista.length === 0) return null;
            return (
              <div key={cat.id} className="mt-16 first:mt-0 lg:mt-20">
                <Reveal>
                  <div className="mx-auto max-w-[53rem] text-center">
                    <Eyebrow className="text-gold-deep mb-3 justify-center">{cat.rotulo}</Eyebrow>
                    <h2 className="text-navy text-3xl font-extrabold text-balance sm:text-4xl">{cat.titulo}</h2>
                    <p className="text-muted-foreground mt-3 text-[0.9375rem] leading-relaxed">{cat.descricao}</p>
                  </div>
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
