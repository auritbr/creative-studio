import { createFileRoute, Link } from "@tanstack/react-router";
import { Archive } from "lucide-react";
import { fotos } from "@/content/images";
import { seo } from "@/lib/seo";
import { Eyebrow, Rings, StaffLines } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { Acervo } from "@/components/site/Documents";
import { CtaSection } from "@/components/site/CtaSection";

const descricao =
  "Documentos, registros e materiais que apresentam a trajetória, as ações e a atuação institucional da Lira Santa Rita de Viçosa.";

export const Route = createFileRoute("/quem-somos/transparencia")({
  head: () => ({ meta: seo("Transparência", descricao) }),
  component: Transparencia,
});

function Transparencia() {
  return (
    <>
      <PageHero
        eyebrow="Quem Somos"
        title="Transparência"
        image={fotos.acervo}
        description={
          <>
            <p>{descricao}</p>
            <p className="text-paper/75 text-base">
              Como organização cultural sem fins lucrativos e Ponto de Cultura, a Lira Santa Rita de Viçosa mantém o
              compromisso de tornar acessíveis informações que contribuam para a transparência de sua atuação e para o
              fortalecimento da relação com a comunidade, parceiros, apoiadores e demais interessados.
            </p>
          </>
        }
      />

      <section className="bg-paper relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="compromisso">
        <StaffLines className="text-navy/10 absolute inset-x-0 top-1/2 -z-10 h-56 w-full -translate-y-1/2" />
        <Rings className="text-teal/20 absolute -top-16 -right-16 -z-10 size-64" count={4} />
        <div className="bg-steel/15 absolute -bottom-20 -left-20 -z-10 size-56 rounded-full" />
        <Container>
          <Reveal className="mx-auto max-w-[58rem] text-center">
            <Eyebrow className="text-gold-deep mb-6 justify-center">Compromisso institucional</Eyebrow>
            <h2 id="compromisso" className="text-navy text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Responsabilidade, organização e transparência
            </h2>
            <div className="text-muted-foreground mt-8 space-y-6 text-base sm:text-lg">
              <p>
                A Lira Santa Rita de Viçosa acredita que o trabalho desenvolvido junto à comunidade também se fortalece
                por meio de uma gestão responsável, organizada e transparente.
              </p>
              <p>
                Nesta página, reunimos documentos institucionais, certificados, reconhecimentos, portfólios, prestações
                de contas e outros registros que ajudam a apresentar a atuação da instituição e a documentar sua
                trajetória.
              </p>
              <p>
                A disponibilização desses materiais amplia o acesso às informações da Lira Santa Rita de Viçosa e
                permite acompanhar diferentes aspectos das ações, projetos e atividades desenvolvidos ao longo de sua
                história.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite py-20 lg:py-24" aria-labelledby="acervo">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-gold-deep font-display mb-5 flex items-center justify-center gap-2 text-xs font-bold tracking-[0.22em] uppercase">
              <Archive className="size-4" aria-hidden="true" />
              Acervo
            </p>
            <h2 id="acervo" className="text-navy text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Acervo institucional
            </h2>
            <p className="text-muted-foreground mt-6 text-base sm:text-lg">
              Acesse documentos, certificados, reconhecimentos, portfólios e registros da Lira Santa Rita de Viçosa,
              organizados por categoria para facilitar a consulta pública.
            </p>
          </Reveal>
          <div className="mt-12">
            <Acervo />
          </div>
        </Container>
      </section>

      <CtaSection
        title="Transparência que fortalece vínculos."
        description="Acreditamos que o acesso à informação contribui para fortalecer a confiança, a participação e a relação da instituição com a comunidade."
        tom="teal"
        acento="lavender"
        layout="arco"
      >
        <Link to="/quem-somos" className={glass("light", "md")}>
          Conheça nossa história
        </Link>
        <Link to="/contato" className={glass("gold", "md")}>
          Fale conosco
        </Link>
      </CtaSection>
    </>
  );
}
