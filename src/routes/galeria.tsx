import { createFileRoute } from "@tanstack/react-router";
import { ImageOff } from "lucide-react";
import { fotos } from "@/content/images";
import { albuns } from "@/content/gallery";
import { seo } from "@/lib/seo";
import { StaffLines } from "@/components/music/Shapes";
import { Container, EmptyState, FilterPills, Reveal, comParametro, texto } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { PhotoGrid } from "@/components/site/Gallery";

const descricao =
  "Conheça, por meio das imagens, diferentes momentos da trajetória da Lira Santa Rita de Viçosa, com registros de oficinas, apresentações, projetos, eventos, ações culturais e atividades realizadas junto à comunidade.";

export const Route = createFileRoute("/galeria")({
  validateSearch: (s: Record<string, unknown>): { ano?: string } => {
    const ano = texto(typeof s["ano"] === "number" ? String(s["ano"]) : s["ano"]);
    return ano ? { ano } : {};
  },
  head: () => ({ meta: seo("Galeria de Fotos", descricao) }),
  component: Galeria,
});

const cores = ["bg-gold", "bg-bordeaux", "bg-teal", "bg-steel"];

function Galeria() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const setAno = (valor: string) =>
    void navigate({ to: ".", search: (prev) => comParametro(prev, "ano", valor), replace: true, resetScroll: false });

  const anos = Array.from(new Set(albuns.map((a) => a.ano))).sort((a, b) => b - a);
  const ano = anos.find((a) => String(a) === search.ano);
  const lista = albuns
    .filter((a) => ano === undefined || a.ano === ano)
    .sort((a, b) => b.ano - a.ano);

  return (
    <>
      <PageHero eyebrow="Registros" title="Galeria de Fotos" description={<p>{descricao}</p>} image={fotos.plateia} />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <FilterPills
            label="Filtrar álbuns por ano"
            value={ano === undefined ? "" : String(ano)}
            onChange={setAno}
            options={[{ value: "", label: "Todos os anos" }, ...anos.map((a) => ({ value: String(a), label: String(a) }))]}
          />

          {lista.length === 0 ? (
            <div className="mt-14">
              <EmptyState
                title="Nenhum álbum encontrado"
                text="Selecione outro ano para ver os álbuns disponíveis."
                icon={<ImageOff className="size-10" aria-hidden="true" />}
              />
            </div>
          ) : (
            lista.map((album, i) => (
              <section key={album.id} className="mt-16" aria-labelledby={`album-${album.id}`}>
                <Reveal>
                  <h2 id={`album-${album.id}`} className="text-navy text-3xl font-extrabold sm:text-4xl">
                    {album.titulo}
                  </h2>
                  <div className="mt-4 flex items-center gap-4">
                    <span className={`block h-1 w-16 rounded-full ${cores[i % cores.length] ?? "bg-gold"}`} aria-hidden="true" />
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
