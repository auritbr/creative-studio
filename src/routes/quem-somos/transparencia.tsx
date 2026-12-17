import { createFileRoute, Link } from "@tanstack/react-router";
import { fotos } from "@/content/images";
import { categoriasDocumento, documentos } from "@/content/documents";
import { seo } from "@/lib/seo";
import { Eyebrow, Rings, StaffLines } from "@/components/music/Shapes";
import { Container, FilterPills, Reveal, SearchField, comParametro, glass, texto } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { DocumentList } from "@/components/site/Documents";
import { CtaSection } from "@/components/site/CtaSection";

const descricao =
  "Documentos, registros e materiais que apresentam a trajetória, as ações e a atuação institucional da Lira Santa Rita de Viçosa.";

export const Route = createFileRoute("/quem-somos/transparencia")({
  validateSearch: (s: Record<string, unknown>): { categoria?: string; ano?: string; q?: string } => {
    const out: { categoria?: string; ano?: string; q?: string } = {};
    const categoria = texto(s["categoria"]);
    const ano = texto(typeof s["ano"] === "number" ? String(s["ano"]) : s["ano"]);
    const q = texto(s["q"]);
    if (categoria) out.categoria = categoria;
    if (ano) out.ano = ano;
    if (q) out.q = q;
    return out;
  },
  head: () => ({ meta: seo("Transparência", descricao) }),
  component: Transparencia,
});

function Transparencia() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (chave: "categoria" | "ano" | "q", valor: string) =>
    void navigate({ to: ".", search: (prev) => comParametro(prev, chave, valor), replace: true, resetScroll: false });

  const categoria = categoriasDocumento.find((c) => c === search.categoria) ?? "";
  const ano = search.ano ?? "";
  const q = (search.q ?? "").trim().toLowerCase();
  const anos = Array.from(new Set(documentos.map((d) => d.ano).filter((a): a is number => typeof a === "number"))).sort((a, b) => b - a);

  const filtrados = documentos
    .filter((d) => !categoria || d.categoria === categoria)
    .filter((d) => !ano || String(d.ano) === ano)
    .filter((d) => !q || `${d.nome} ${d.descricao ?? ""}`.toLowerCase().includes(q))
    .sort((a, b) => a.categoria.localeCompare(b.categoria) || (b.ano ?? 0) - (a.ano ?? 0));

  const filtrando = Boolean(categoria || ano || q);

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

      <section className="bg-paper py-24 lg:py-32" aria-labelledby="compromisso">
        <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Compromisso institucional</Eyebrow>
            <h2 id="compromisso" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Responsabilidade, organização e transparência
            </h2>
            <div className="text-muted-foreground mt-7 space-y-5 text-base sm:text-lg">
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
          <Reveal delay={120} className="relative mx-auto aspect-[5/6] w-full max-w-md">
            <Rings className="text-teal/50 absolute -top-[4%] -right-[6%] size-[60%]" count={4} />
            <div className="bg-steel absolute bottom-0 left-0 size-[44%] rounded-full" />
            <StaffLines className="text-navy/25 absolute inset-x-[-10%] top-[40%] h-[30%] w-[120%]" />
            <div className="absolute inset-y-[4%] right-[4%] w-[72%] overflow-hidden rounded-[10rem_10rem_2rem_2rem]">
              <img src={fotos.partitura.src} alt={fotos.partitura.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <img
              src={fotos.instrumentos.src}
              alt={fotos.instrumentos.alt}
              loading="lazy"
              decoding="async"
              className="border-paper absolute bottom-[6%] left-[4%] size-[38%] rounded-full border-[6px] object-cover"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite relative py-24 lg:py-32" aria-labelledby="acervo">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow className="text-gold-deep mb-6">Acervo</Eyebrow>
            <h2 id="acervo" className="text-navy text-4xl font-extrabold sm:text-5xl">
              Acervo institucional
            </h2>
            <p className="text-muted-foreground mt-6 text-base sm:text-lg">
              Acesse documentos, certificados, reconhecimentos, portfólios e registros da Lira Santa Rita de Viçosa,
              organizados por categoria para facilitar a consulta pública.
            </p>
          </Reveal>

          <div className="mt-12 space-y-5">
            <FilterPills
              label="Filtrar documentos por categoria"
              value={categoria}
              onChange={(v) => set("categoria", v)}
              options={[{ value: "", label: "Todos" }, ...categoriasDocumento.map((c) => ({ value: c, label: c }))]}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <SearchField
                className="sm:max-w-md sm:flex-1"
                label="Pesquisar documentos"
                placeholder="Pesquisar documentos"
                value={search.q ?? ""}
                onChange={(v) => set("q", v)}
              />
              <label className="glass-panel-light text-navy flex min-h-12 items-center gap-3 rounded-full px-5 text-sm">
                <span className="font-display font-bold">Ano</span>
                <select
                  value={ano}
                  onChange={(e) => set("ano", e.target.value)}
                  className="min-h-11 cursor-pointer bg-transparent pr-2 outline-hidden"
                >
                  <option value="">Todos os anos</option>
                  {anos.map((a) => (
                    <option key={a} value={String(a)}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="text-navy font-display text-sm font-bold" role="status">
              {filtrados.length === 1 ? "1 documento encontrado" : `${filtrados.length} documentos encontrados`}
            </p>
          </div>

          <div className="mt-8">
            <DocumentList
              documentos={filtrados}
              emptyTitle={filtrando ? "Nenhum documento corresponde aos filtros" : "Acervo em organização"}
              emptyText={
                filtrando
                  ? "Ajuste a categoria, o ano ou o termo pesquisado para ver outros resultados."
                  : "Os documentos oficiais da instituição serão publicados aqui assim que estiverem disponíveis."
              }
            />
          </div>
        </Container>
      </section>

      <CtaSection
        title="Transparência que fortalece vínculos."
        description="Acreditamos que o acesso à informação contribui para fortalecer a confiança, a participação e a relação da instituição com a comunidade."
        tom="teal"
        acento="lavender"
        instrumento="clarinete"
        layout="arco"
        foto={fotos.plateia}
      >
        <Link to="/quem-somos" className={glass("light", "lg")}>
          Conheça nossa história
        </Link>
        <Link to="/contato" className={glass("gold", "lg")}>
          Fale conosco
        </Link>
      </CtaSection>
    </>
  );
}
