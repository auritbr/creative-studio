import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { fotos } from "@/content/images";
import { categoriasNoticia, noticias } from "@/content/news";
import { seo } from "@/lib/seo";
import { Container, EmptyState, FilterPills, Reveal, SearchField, comParametro, glass, texto } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { NewsCard } from "@/components/site/NewsCard";

const descricao =
  "Notícias, registros e informações sobre projetos, oficinas, apresentações, eventos, ações comunitárias e outros acontecimentos que fazem parte da atuação da Lira Santa Rita de Viçosa.";

export const Route = createFileRoute("/noticias/")({
  validateSearch: (s: Record<string, unknown>): { categoria?: string; q?: string } => {
    const out: { categoria?: string; q?: string } = {};
    const categoria = texto(s["categoria"]);
    const q = texto(s["q"]);
    if (categoria) out.categoria = categoria;
    if (q) out.q = q;
    return out;
  },
  head: () => ({ meta: seo("Notícias", descricao) }),
  component: Noticias,
});

const POR_PAGINA = 6;

function Noticias() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [visiveis, setVisiveis] = useState(POR_PAGINA);
  const set = (chave: "categoria" | "q", valor: string) => {
    setVisiveis(POR_PAGINA);
    void navigate({ to: ".", search: (prev) => comParametro(prev, chave, valor), replace: true, resetScroll: false });
  };

  const categoria = categoriasNoticia.find((c) => c === search.categoria) ?? "";
  const q = (search.q ?? "").trim().toLowerCase();
  const lista = noticias
    .filter((n) => !categoria || n.categoria === categoria)
    .filter((n) => !q || `${n.titulo} ${n.resumo}`.toLowerCase().includes(q));
  const temExemplos = noticias.some((n) => n.exemplo);

  return (
    <>
      <PageHero eyebrow="Acompanhe" title="Notícias" description={<p>{descricao}</p>} image={fotos.metais} waveClass="text-offwhite" />

      <section className="bg-offwhite py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <FilterPills
              className="lg:max-w-3xl"
              label="Filtrar notícias por categoria"
              value={categoria}
              onChange={(v) => set("categoria", v)}
              options={[{ value: "", label: "Todas" }, ...categoriasNoticia.map((c) => ({ value: c, label: c }))]}
            />
            <SearchField
              className="lg:w-80 lg:shrink-0"
              label="Pesquisar notícias"
              placeholder="Pesquisar notícias"
              value={search.q ?? ""}
              onChange={(v) => set("q", v)}
            />
          </div>

          {temExemplos ? (
            <p className="border-gold bg-paper text-muted-foreground mt-8 max-w-3xl rounded-r-2xl border-l-2 p-5 text-sm">
              As notícias abaixo são exemplos de estrutura, com imagens ilustrativas. As notícias oficiais serão
              publicadas pela instituição.
            </p>
          ) : null}

          {lista.length === 0 ? (
            <div className="mt-12">
              <EmptyState
                title="Nenhuma notícia encontrada"
                text="Ajuste a categoria ou o termo pesquisado para ver outras notícias."
                icon={<Newspaper className="size-10" aria-hidden="true" />}
              />
            </div>
          ) : (
            <>
              <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {lista.slice(0, visiveis).map((n, i) => (
                  <li key={n.slug}>
                    <Reveal delay={(i % 3) * 80} className="h-full">
                      <NewsCard noticia={n} />
                    </Reveal>
                  </li>
                ))}
              </ul>
              {lista.length > visiveis ? (
                <div className="mt-12 text-center">
                  <button type="button" onClick={() => setVisiveis((v) => v + POR_PAGINA)} className={glass("dark", "lg")}>
                    Carregar mais notícias
                  </button>
                </div>
              ) : null}
            </>
          )}
        </Container>
      </section>
    </>
  );
}
