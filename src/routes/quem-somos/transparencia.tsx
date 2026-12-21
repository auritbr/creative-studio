import { createFileRoute, Link } from "@tanstack/react-router";
import { Archive } from "lucide-react";
import { fotos } from "@/content/images";
import { compromissoInstitucional, ctaTransparencia, heroTransparencia, secaoAcervo } from "@/content/transparencia";
import { seo } from "@/lib/seo";
import { Eyebrow, Rings, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { Acervo } from "@/components/site/Documents";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/quem-somos/transparencia")({
  head: () => ({ meta: seo(heroTransparencia.titulo, heroTransparencia.paragrafos[0] ?? "") }),
  component: Transparencia,
});

function Transparencia() {
  return (
    <>
      <PageHero
        eyebrow={heroTransparencia.identificacao}
        title={heroTransparencia.titulo}
        image={fotos.acervo}
        description={heroTransparencia.paragrafos.map((t, i) => (
          <p key={t} className={i > 0 ? "text-paper/75 text-base" : undefined}>
            {t}
          </p>
        ))}
      />

      <section className="bg-paper relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="compromisso">
        <StaffLines className="text-navy/10 absolute inset-x-0 top-1/2 -z-10 h-56 w-full -translate-y-1/2" />
        <Rings className="text-teal/20 absolute -top-16 -right-16 -z-10 size-64" count={4} />
        <div className="bg-steel/15 absolute -bottom-20 -left-20 -z-10 size-56 rounded-full" />
        <Container>
          <Reveal className="mx-auto max-w-[58rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">{compromissoInstitucional.identificacao}</Eyebrow>
            <h2 id="compromisso" className="text-navy text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {compromissoInstitucional.titulo}
            </h2>
            <div className="text-muted-foreground mt-8 space-y-6 text-base">
              {compromissoInstitucional.paragrafos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite py-20 lg:py-24" aria-labelledby="acervo">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-gold-deep font-display mb-5 flex items-center justify-center gap-2 text-xs font-bold tracking-[0.22em] uppercase">
              <Archive className="size-4" aria-hidden="true" />
              {secaoAcervo.identificacao}
            </p>
            <h2 id="acervo" className="text-navy text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {secaoAcervo.titulo}
            </h2>
            <p className="text-muted-foreground mt-6 text-base">
              {secaoAcervo.descricao}
            </p>
          </Reveal>
          <div className="mt-12">
            <Acervo />
          </div>
        </Container>
      </section>

      <CtaSection
        title={ctaTransparencia.titulo}
        description={ctaTransparencia.descricao}
        tom="teal"
        acento="lavender"
        layout="campana"
      >
        <Link to="/quem-somos" className={glass("gold", "md")}>
          Conheça nossa história
        </Link>
        <Link to="/contato" className={glass("light", "md")}>
          Fale conosco
        </Link>
      </CtaSection>
    </>
  );
}
