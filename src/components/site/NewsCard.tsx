import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { formatarData, type Noticia } from "@/content/news";
import { ExampleBadge } from "./ui";

export function NewsCard({ noticia }: { noticia: Noticia }) {
  return (
    <article className="group border-border bg-card shadow-soft hover:shadow-lift relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border transition-all duration-500 hover:-translate-y-1.5">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={noticia.capa.src}
          alt={noticia.capa.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {noticia.exemplo ? <ExampleBadge className="absolute top-4 left-4" /> : null}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
          <span className="text-bordeaux tracking-[0.14em] uppercase">{noticia.categoria}</span>
          <span className="bg-gold size-1 rounded-full" aria-hidden="true" />
          <time className="text-muted-foreground" dateTime={noticia.data ?? undefined}>
            {formatarData(noticia.data)}
          </time>
        </p>
        <h3 className="text-navy mt-4 text-xl leading-snug font-extrabold">
          <Link
            to="/noticias/$slug"
            params={{ slug: noticia.slug }}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {noticia.titulo}
          </Link>
        </h3>
        <p className="text-muted-foreground mt-3 text-sm">{noticia.resumo}</p>
        <p className="text-navy font-display mt-auto flex items-center gap-2 pt-6 text-sm font-bold" aria-hidden="true">
          Ler notícia
          <ArrowRight className="text-gold-deep size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </p>
      </div>
    </article>
  );
}
