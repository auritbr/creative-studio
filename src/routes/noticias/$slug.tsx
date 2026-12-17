import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Facebook, Link2, Mail } from "lucide-react";
import { toast } from "sonner";
import { formatarData, getNoticia, noticias } from "@/content/news";
import { seo } from "@/lib/seo";
import { SoundBars, StaffLines } from "@/components/music/Shapes";
import { Container, ExampleBadge, glass } from "@/components/site/ui";
import { PhotoGrid } from "@/components/site/Gallery";
import { NewsCard } from "@/components/site/NewsCard";

export const Route = createFileRoute("/noticias/$slug")({
  loader: ({ params }) => {
    const n = getNoticia(params.slug);
    if (!n) throw notFound();
    return { titulo: n.titulo, resumo: n.resumo, data: n.data, exemplo: n.exemplo === true };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(loaderData.titulo, loaderData.resumo, { tipo: "article", noindex: loaderData.exemplo })
      : seo("Notícia", "Notícia da Lira Santa Rita de Viçosa.", { noindex: true }),
    scripts:
      loaderData && !loaderData.exemplo
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "NewsArticle",
                headline: loaderData.titulo,
                description: loaderData.resumo,
                ...(loaderData.data ? { datePublished: loaderData.data } : {}),
              }),
            },
          ]
        : [],
  }),
  component: NoticiaPage,
  notFoundComponent: () => (
    <section className="bg-navy-deep text-paper px-5 pt-40 pb-28 text-center">
      <h1 className="text-4xl font-extrabold">Notícia não encontrada</h1>
      <Link to="/noticias" className={glass("gold", "md", "mt-8")}>
        Voltar para notícias
      </Link>
    </section>
  ),
  errorComponent: () => (
    <section className="bg-navy-deep text-paper px-5 pt-40 pb-28 text-center">
      <h1 className="text-4xl font-extrabold">Não foi possível carregar a notícia</h1>
      <Link to="/noticias" className={glass("gold", "md", "mt-8")}>
        Voltar para notícias
      </Link>
    </section>
  ),
});

function WhatsappGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413A11.815 11.815 0 0012.05 0zm0 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884z" />
    </svg>
  );
}

function Compartilhar({ titulo }: { titulo: string }) {
  const [url, setUrl] = useState("");
  const [copiado, setCopiado] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(titulo);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      toast.success("Link copiado.");
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      toast.error("Não foi possível copiar o link.");
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="text-navy font-display mr-2 text-sm font-bold">Compartilhar</p>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no WhatsApp" className={glass("frost", "sm", "size-11 px-0")}>
        <WhatsappGlyph />
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no Facebook" className={glass("frost", "sm", "size-11 px-0")}>
        <Facebook className="size-4" aria-hidden="true" />
      </a>
      <a href={`mailto:?subject=${t}&body=${u}`} aria-label="Compartilhar por e-mail" className={glass("frost", "sm", "size-11 px-0")}>
        <Mail className="size-4" aria-hidden="true" />
      </a>
      <button type="button" onClick={copiar} aria-label="Copiar link da notícia" className={glass("frost", "sm", "size-11 px-0")}>
        {copiado ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

function NoticiaPage() {
  const { slug } = Route.useParams();
  const n = getNoticia(slug);
  if (!n) return null;
  const relacionadas = [
    ...noticias.filter((x) => x.slug !== n.slug && x.categoria === n.categoria),
    ...noticias.filter((x) => x.slug !== n.slug && x.categoria !== n.categoria),
  ].slice(0, 3);

  return (
    <>
      <section className="bg-navy-deep text-paper relative isolate overflow-hidden pt-36 pb-40 lg:pt-44">
        <StaffLines flow className="text-gold/30 absolute inset-x-0 bottom-10 -z-10 h-56 w-full" />
        <Container className="max-w-4xl">
          <Link to="/noticias" className={glass("light", "sm")}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar para notícias
          </Link>
          <p className="mt-10 flex flex-wrap items-center gap-3 text-sm font-semibold">
            <span className="text-gold tracking-[0.16em] uppercase">{n.categoria}</span>
            <span className="bg-paper/50 size-1 rounded-full" aria-hidden="true" />
            <time dateTime={n.data ?? undefined} className="text-paper/80">
              {formatarData(n.data)}
            </time>
            {n.exemplo ? <ExampleBadge>Conteúdo de exemplo</ExampleBadge> : null}
          </p>
          <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl lg:text-6xl">{n.titulo}</h1>
          <p className="text-paper/85 mt-6 max-w-2xl text-lg">{n.resumo}</p>
        </Container>
      </section>

      <article className="bg-paper pb-24">
        <Container className="max-w-5xl">
          <img
            src={n.capa.src}
            alt={n.capa.alt}
            fetchPriority="high"
            decoding="async"
            className="shadow-lift relative -mt-24 aspect-[16/9] w-full rounded-[2.5rem_2.5rem_2.5rem_0.75rem] object-cover"
          />
        </Container>
        <Container className="max-w-3xl">
          <div className="text-foreground/90 mt-14 space-y-6 text-lg leading-[1.85]">
            {n.conteudo.map((p, i) => (
              <p key={i} className={i === 0 ? "text-navy font-display text-xl font-semibold" : undefined}>
                {p}
              </p>
            ))}
          </div>
          {n.fotos && n.fotos.length > 0 ? (
            <div className="mt-14">
              <h2 className="text-navy text-2xl font-extrabold">Fotografias relacionadas</h2>
              <PhotoGrid fotos={n.fotos} className="mt-6 md:grid-cols-2 lg:grid-cols-2" />
            </div>
          ) : null}
          <div className="border-border mt-14 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Compartilhar titulo={n.titulo} />
            <Link to="/noticias" className={glass("dark", "sm", "self-start")}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              Voltar para notícias
            </Link>
          </div>
        </Container>
      </article>

      <section className="bg-offwhite py-20 lg:py-24" aria-labelledby="relacionadas">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 id="relacionadas" className="text-navy text-3xl font-extrabold sm:text-4xl">
              Notícias relacionadas
            </h2>
            <SoundBars className="text-gold-deep hidden h-10 sm:flex" count={18} />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relacionadas.map((x) => (
              <NewsCard key={x.slug} noticia={x} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
