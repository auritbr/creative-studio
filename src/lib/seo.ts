import { site } from "@/content/site";

/** Metadados individuais de cada página. */
export function seo(titulo: string, descricao: string, opts: { tipo?: string; imagem?: string; noindex?: boolean } = {}) {
  const title = titulo === site.nome ? `${site.nome} — ${site.selo}` : `${titulo} | ${site.nome}`;
  return [
    { title },
    { name: "description", content: descricao },
    { property: "og:title", content: title },
    { property: "og:description", content: descricao },
    { property: "og:type", content: opts.tipo ?? "website" },
    { property: "og:site_name", content: site.nomeCompleto },
    { property: "og:locale", content: "pt_BR" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(opts.imagem ? [{ property: "og:image", content: opts.imagem }, { name: "twitter:image", content: opts.imagem }] : []),
    ...(opts.noindex ? [{ name: "robots", content: "noindex" }] : []),
  ];
}
