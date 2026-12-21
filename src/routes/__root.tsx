import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import consentDefaults from "../lib/consent-defaults.txt?raw";
import { site } from "@/content/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ShapeDefs } from "@/components/music/Shapes";
import { CookieConsent } from "@/components/floating/CookieConsent";
import { AccessibilityPanel } from "@/components/floating/AccessibilityPanel";
import { VLibras, WhatsappButton } from "@/components/floating/Floating";
import { Toaster } from "@/components/ui/sonner";
import { reportLovableError } from "../lib/lovable-error-reporting";

function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <>
      <div id="site-shell">
        <a
          href="#conteudo"
          className="bg-gold text-graphite sr-only z-[100] rounded-full px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Ir para o conteúdo
        </a>
        <ShapeDefs />
        <Header />
        <main id="conteudo" key={pathname} className="animate-page-in">
          {children}
        </main>
        <Footer />
        <AccessibilityPanel />
        <WhatsappButton />
        <VLibras />
        <Toaster position="top-center" richColors />
      </div>
      <CookieConsent />
    </>
  );
}

function Aviso({ codigo, titulo, texto, children }: { codigo?: string; titulo: string; texto: string; children: ReactNode }) {
  return (
    <section className="bg-navy-deep text-paper flex min-h-[80vh] items-center px-5 pt-32 pb-24">
      <div className="mx-auto max-w-xl text-center">
        {codigo ? <p className="text-gold font-display text-8xl font-extrabold">{codigo}</p> : null}
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{titulo}</h1>
        <p className="text-paper/80 mt-4">{texto}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}

function NotFoundComponent() {
  return (
    <Aviso codigo="404" titulo="Página não encontrada" texto="O endereço acessado não existe ou foi movido.">
      <Link to="/" className="glass-btn glass-gold min-h-12 px-6">
        Voltar para a página inicial
      </Link>
    </Aviso>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <Aviso titulo="Esta página não carregou" texto="Algo deu errado. Tente novamente ou volte para a página inicial.">
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className="glass-btn glass-gold min-h-12 px-6"
      >
        Tentar novamente
      </button>
      <a href="/" className="glass-btn glass-light min-h-12 px-6">
        Página inicial
      </a>
    </Aviso>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${site.nome} — ${site.selo}` },
      { name: "description", content: site.descricao },
      { name: "author", content: site.nomeCompleto },
      { name: "theme-color", content: "#14243D" },
      { property: "og:title", content: `${site.nome} — ${site.selo}` },
      { property: "og:description", content: site.descricao },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icon-192.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      { children: consentDefaults },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["NGO", "MusicGroup"],
          name: site.nomeCompleto,
          alternateName: site.nome,
          description: site.descricao,
          ...(site.contato.email ? { email: site.contato.email } : {}),
          ...(site.contato.telefone ? { telephone: site.contato.telefone } : {}),
          ...(site.contato.endereco ? { address: site.contato.endereco } : {}),
          sameAs: site.redes.map((r) => r.url).filter(Boolean),
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Shell>
        <Outlet />
      </Shell>
    </QueryClientProvider>
  );
}
