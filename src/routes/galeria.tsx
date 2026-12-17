import { createFileRoute } from "@tanstack/react-router";
import { ImageOff } from "lucide-react";
import { fotos } from "@/content/images";
import { albuns } from "@/content/gallery";
import { seo } from "@/lib/seo";
import { StaffLines } from "@/components/music/Shapes";
import { Container, EmptyState, ExampleBadge, FilterPills, Reveal, SearchField, comParametro, texto } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { PhotoGrid } from "@/components/site/Gallery";

const descricao =
  "Conheça, por meio das imagens, diferentes momentos da trajetória da Lira Santa Rita de Viçosa, com registros de oficinas, apresentações, projetos, eventos, ações culturais e atividades realizadas junto à comunidade.";

export const Route = createFileRoute("/galeria")({
  validateSearch: (s: Record<string, unknown>): { ano?: string; q?: string } => {
    const out: { ano?: string; q?: string } = {};
    const ano = texto(typeof s["ano"] === "number" ? String(s["ano"]) : s["ano"]);
    const q = texto(s["q"]);
    if (ano) out.ano = ano;
    if (q) out.q = q;
    return out;
  },
  head: () => ({ meta: seo("Galeria de Fotos", descricao) }),
  component: Galeria,
});

const cores = ["bg-gold", "bg-bordeaux", "bg-teal", "bg-steel"];

function Galeria() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (chave: "ano" | "q", valor: string) =>
    void navigate({ to: ".", search: (prev) => comParametro(prev, chave, valor), replace: true, resetScroll: false });

  const anos = Array.from(new Set(albuns.map((a) => a.ano))).sort((a, b) => b - a);
  const ano = anos.find((a) => String(a) === search.ano);
  const q = (search.q ?? "").trim().toLowerCase();
  const lista = albuns
    .filter((a) => ano === undefined || a.ano === ano)
    .filter((a) => !q || a.titulo.toLowerCase().includes(q))
    .sort((a, b) => b.ano - a.ano);

  return (
    <>
      <PageHero eyebrow="Registros" title="Galeria de Fotos" description={<p>{descricao}</p>} image={fotos.plateia} />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <FilterPills
              label="Filtrar álbuns por ano"
              value={ano === undefined ? "" : String(ano)}
              onChange={(v) => set("ano", v)}
              options={[{ value: "", label: "Todos os anos" }, ...anos.map((a) => ({ value: String(a), label: String(a) }))]}
            />
            <SearchField
              className="lg:w-80"
              label="Pesquisar por evento"
              placeholder="Pesquisar por evento"
              value={search.q ?? ""}
              onChange={(v) => set("q", v)}
            />
          </div>

          {lista.length === 0 ? (
            <div className="mt-14">
              <EmptyState
                title="Nenhum álbum encontrado"
                text="Ajuste o ano ou o termo pesquisado para ver outros álbuns."
                icon={<ImageOff className="size-10" aria-hidden="true" />}
              />
            </div>
          ) : (
            lista.map((album, i) => (
              <section key={album.id} className="mt-16" aria-labelledby={`album-${album.id}`}>
                <Reveal>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 id={`album-${album.id}`} className="text-navy text-3xl font-extrabold sm:text-4xl">
                      {album.titulo}
                    </h2>
                    {album.exemplo ? <ExampleBadge>Imagens ilustrativas</ExampleBadge> : null}
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <span className={`block h-1 w-16 rounded-full ${cores[i % cores.length] ?? "bg-gold"}`} aria-hidden="true" />
                    <p className="text-muted-foreground text-sm font-semibold">
                      {album.data ? `${album.data} de ${album.ano}` : album.ano} · {album.fotos.length} fotografias
                    </p>
                    <StaffLines className="text-navy/20 hidden h-8 flex-1 sm:block" />
                  </div>
                </Reveal>
                <PhotoGrid fotos={album.fotos} className="mt-8" />
              </section>
            ))
          )}
        </Container>
      </section>
    </>
  );
}
