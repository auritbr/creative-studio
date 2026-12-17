import { createFileRoute } from "@tanstack/react-router";
import { projetos } from "@/content/projects";
import { noticias } from "@/content/news";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          "/",
          "/quem-somos",
          "/quem-somos/equipe",
          "/quem-somos/transparencia",
          "/projetos",
          ...projetos.map((p) => `/projetos/${p.slug}`),
          "/galeria",
          "/noticias",
          ...noticias.filter((n) => !n.exemplo).map((n) => `/noticias/${n.slug}`),
          "/contato",
          "/politica-de-privacidade",
          "/termos-de-uso",
          "/politica-de-cookies",
          "/acessibilidade",
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
