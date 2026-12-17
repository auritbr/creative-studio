import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { fotos } from "@/content/images";
import { categoriasNoticia, noticias } from "@/content/news";
import { seo } from "@/lib/seo";
import { totalDePaginas } from "@/lib/pagination";
import { Container, EmptyState, FilterPills, Pagination, Reveal, SearchField, texto } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { NewsCard } from "@/components/site/NewsCard";

const descricao =
  "Notícias, registros e informações sobre projetos, oficinas, apresentações, eventos, ações comunitárias e outros acontecimentos que fazem parte da atuação da Lira Santa Rita de Viçosa.";

export const Route = createFileRoute("/noticias/")({
  validateSearch: (s: Record<string, unknown>): { categoria?: string; q?: string; pagina?: number } => {
    const out: { categoria?: string; q?: string; pagina?: number } = {};
    const pagina = Math.floor(Number(s["pagina"]));
    if (Number.isFinite(pagina) && pagina > 1) out.pagina = pagina;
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
  const listaRef = useRef<HTMLDivElement>(null);
  // filtros e pesquisa voltam para a primeira página
  const set = (chave: "categoria" | "q", valor: string) =>
    void navigate({
      to: ".",
      search: (prev) => {
        const next = { ...prev };
        delete next.pagina;
        if (valor) next[chave] = valor;
        else delete next[chave];
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  const irParaPagina = (p: number) => {
    void navigate({
      to: ".",
      search: (prev) => {
        const next = { ...prev };
        if (p > 1) next.pagina = p;
        else delete next.pagina;
        return next;
      },
      resetScroll: false,
    });
    const semMovimento =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y-motion");
    listaRef.current?.scrollIntoView({ behavior: semMovimento ? "auto" : "smooth", block: "start" });
  };

  const categoria = categoriasNoticia.find((c) => c === search.categoria) ?? "";
  const q = (search.q ?? "").trim().toLowerCase();
  const lista = noticias
    .filter((n) => !categoria || n.categoria === categoria)
    .filter((n) => !q || `${n.titulo} ${n.resumo}`.toLowerCase().includes(q));
  const total = totalDePaginas(lista.length, POR_PAGINA);
  const pagina = Math.min(search.pagina ?? 1, total);
  const visiveis = lista.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  return (
    <>
      <PageHero eyebrow="Acompanhe" title="Notícias" description={<p>{descricao}</p>} image={fotos.metais} waveClass="text-offwhite" />

      <section className="bg-offwhite py-20 lg:py-28">
        <Container>
          <div ref={listaRef} className="flex scroll-mt-28 flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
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
                {visiveis.map((n, i) => (
                  <li key={n.slug}>
                    <Reveal delay={(i % 3) * 80} className="h-full">
                      <NewsCard noticia={n} />
                    </Reveal>
                  </li>
                ))}
              </ul>
              <Pagination className="mt-12" label="Paginação das notícias" page={pagina} total={total} onChange={irParaPagina} />
            </>
          )}
        </Container>
      </section>
    </>
  );
}
