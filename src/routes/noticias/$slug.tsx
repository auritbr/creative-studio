import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Check, Facebook, Instagram, Link2, Linkedin, Tag } from "lucide-react";
import { toast } from "sonner";
import { formatarData, getNoticia, noticias } from "@/content/news";
import { seo } from "@/lib/seo";
import { SoundBars, StaffLines } from "@/components/music/Shapes";
import { Container, glass } from "@/components/site/ui";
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
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const pill = glass("frost", "xs");

function Compartilhar({ titulo }: { titulo: string }) {
  const [url, setUrl] = useState("");
  const [copiado, setCopiado] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(titulo);

  const copiar = async (): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      return true;
    } catch {
      toast.error("Não foi possível copiar o link.");
      return false;
    }
  };
  const copiarLink = async () => {
    if (!(await copiar())) return;
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };
  // O Instagram não tem endereço de compartilhamento na web: usa o compartilhamento do aparelho ou copia o link.
  const instagram = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: titulo, url: url || window.location.href });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    if (await copiar()) toast("Link copiado. Cole no Instagram para compartilhar.");
  };

  return (
    <div className="border-border bg-offwhite/70 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[1.125rem] border px-5 py-4">
      <p className="text-navy font-display text-[0.9375rem] font-semibold">Compartilhe:</p>
      <div className="flex flex-wrap gap-2">
        <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no WhatsApp" className={pill}>
          <WhatsappGlyph />
          WhatsApp
        </a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no Facebook" className={pill}>
          <Facebook className="size-4" aria-hidden="true" />
          Facebook
        </a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no LinkedIn" className={pill}>
          <Linkedin className="size-4" aria-hidden="true" />
          LinkedIn
        </a>
        <button type="button" onClick={instagram} aria-label="Compartilhar no Instagram" className={pill}>
          <Instagram className="size-4" aria-hidden="true" />
          Instagram
        </button>
        <button type="button" onClick={copiarLink} className={pill}>
          {copiado ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
          <span aria-live="polite">{copiado ? "Link copiado!" : "Copiar link"}</span>
        </button>
      </div>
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
      <section className="bg-navy-deep text-paper relative isolate flex min-h-[27.5rem] items-end overflow-hidden">
        <img src={n.capa.src} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in oklab, var(--navy-deep) 94%, transparent) 0%, color-mix(in oklab, var(--navy-deep) 78%, transparent) 48%, color-mix(in oklab, var(--navy-deep) 38%, transparent) 100%), linear-gradient(0deg, color-mix(in oklab, var(--navy-deep) 60%, transparent), transparent 60%)",
          }}
        />
        <StaffLines flow className="text-gold/30 absolute inset-x-0 -bottom-6 -z-10 h-40 w-full" />
        <Container className="pt-32 pb-12 lg:pt-36 lg:pb-14">
          <Link to="/noticias" className="text-paper/85 hover:text-gold font-display inline-flex min-h-11 items-center gap-2 text-sm font-semibold transition-colors">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar para Notícias
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="bg-gold text-graphite inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5">
              <Tag className="size-3.5" aria-hidden="true" />
              {n.categoria}
            </span>
            <span className="border-paper/25 bg-paper/10 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 backdrop-blur-md">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              <time dateTime={n.data ?? undefined}>{formatarData(n.data)}</time>
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl leading-[1.18] font-extrabold sm:text-4xl lg:text-5xl">{n.titulo}</h1>
        </Container>
      </section>

      <article className="bg-paper py-16 lg:py-20">
        <Container className="max-w-[58rem]">
          <div className="text-foreground/90 space-y-5 text-base leading-[1.8]">
            {n.conteudo.map((p, i) => (
              <p key={i} className={i === 0 ? "text-navy font-display text-lg font-semibold" : undefined}>
                {p}
              </p>
            ))}
          </div>
          {n.fotos && n.fotos.length > 0 ? (
            <div className="mt-14">
              <h2 className="text-navy text-3xl font-extrabold sm:text-4xl">Galeria da notícia</h2>
              <PhotoGrid fotos={n.fotos} className="mt-8 grid-cols-2 md:grid-cols-2 lg:grid-cols-3" />
            </div>
          ) : null}
          <div className="mt-12">
            <Compartilhar titulo={n.titulo} />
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
