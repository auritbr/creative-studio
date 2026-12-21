import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import { projetoDeApoio, projetos } from "@/content/projects";
import { LyreMark } from "@/components/music/Shapes";
import { glass } from "./ui";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-3", className)} aria-label={`${site.nome} — página inicial`}>
      <span className="text-gold flex size-11 shrink-0 items-center justify-center rounded-full border border-current/50">
        <LyreMark className="h-7 w-auto" />
      </span>
      <span className="font-display leading-tight">
        <span className="block text-[0.62rem] font-bold tracking-[0.24em] uppercase opacity-75">{site.selo}</span>
        <span className="block text-[0.98rem] font-extrabold tracking-tight">{site.nome}</span>
      </span>
    </Link>
  );
}

const itemClass =
  "font-display inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-[0.9rem] xl:px-3.5 font-semibold text-paper/90 transition-colors hover:text-gold data-[status=active]:text-gold";
const subClass =
  "block rounded-xl px-4 py-2.5 text-sm font-medium text-paper/90 transition-colors hover:bg-paper/10 hover:text-gold data-[status=active]:text-gold";

function QuemSomosLinks({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  return (
    <>
      <li>
        <Link to="/quem-somos" activeOptions={{ exact: true }} className={className} onClick={onNavigate}>
          Quem Somos
        </Link>
      </li>
      <li>
        <Link to="/quem-somos/equipe" className={className} onClick={onNavigate}>
          Equipe
        </Link>
      </li>
      <li>
        <Link to="/quem-somos/transparencia" className={className} onClick={onNavigate}>
          Transparência
        </Link>
      </li>
    </>
  );
}

function ProjetosLinks({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  return (
    <>
      {projetos.map((p) => (
        <li key={p.slug}>
          <Link to="/projetos/$slug" params={{ slug: p.slug }} className={className} onClick={onNavigate}>
            {p.nomeCurto}
          </Link>
        </li>
      ))}
    </>
  );
}

type MenuId = "quem" | "projetos";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSub, setMobileSub] = useState<MenuId | null>(null);
  const { pathname } = useLocation();
  const hover = useRef(false); // com o mouse sobre o item, o clique mantém o menu aberto

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const dropdown = (id: MenuId, label: string, active: boolean, links: React.ReactNode, to?: "/projetos") => (
    <li
      className="relative"
      onMouseEnter={() => {
        hover.current = true;
        setOpen(id);
      }}
      onMouseLeave={() => {
        hover.current = false;
        setOpen((o) => (o === id ? null : o));
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen((o) => (o === id ? null : o));
      }}
    >
      {to ? (
        // O texto leva à página principal; a seta abre o submenu (também aberto ao passar o mouse).
        <span className="inline-flex items-center">
          <Link to={to} className={cn(itemClass, "pr-0.5", active && "text-gold")}>
            {label}
          </Link>
          <button
            type="button"
            aria-expanded={open === id}
            aria-controls={`menu-${id}`}
            aria-label={`Submenu de ${label}`}
            onClick={() => setOpen((o) => (o === id && !hover.current ? null : id))}
            className={cn(itemClass, "pr-3.5 pl-0.5", active && "text-gold")}
          >
            <ChevronDown className={cn("size-4 transition-transform duration-300", open === id && "rotate-180")} aria-hidden="true" />
          </button>
        </span>
      ) : (
        <button
          type="button"
          aria-expanded={open === id}
          aria-controls={`menu-${id}`}
          onClick={() => setOpen((o) => (o === id && !hover.current ? null : id))}
          className={cn(itemClass, active && "text-gold")}
        >
          {label}
          <ChevronDown className={cn("size-4 transition-transform duration-300", open === id && "rotate-180")} aria-hidden="true" />
        </button>
      )}
      <div
        id={`menu-${id}`}
        className={cn(
          "absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-300",
          id === "projetos" ? "w-72" : "w-60",
          open === id ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul className="glass-panel-dark rounded-2xl p-2">{links}</ul>
      </div>
    </li>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-paper">
      <div
        className={cn(
          "transition-all duration-500",
          scrolled || mobile ? "glass-panel-dark border-x-0 border-t-0" : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10">
          <Logo className="min-w-0" />

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              <li>
                <Link to="/" activeOptions={{ exact: true }} className={itemClass}>
                  Inicial
                </Link>
              </li>
              {dropdown("quem", "Quem Somos", pathname.startsWith("/quem-somos"), <QuemSomosLinks className={subClass} />)}
              {dropdown("projetos", "Projetos", pathname.startsWith("/projetos"), <ProjetosLinks className={subClass} />, "/projetos")}
              <li>
                <Link to="/noticias" className={itemClass}>
                  Notícias
                </Link>
              </li>
              <li>
                <Link to="/galeria" className={itemClass}>
                  Galeria
                </Link>
              </li>
              <li>
                <Link to="/contato" className={itemClass}>
                  Contato
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Provisório: leva à seção de apoio institucional da Ação Lira Santa Rita. */}
            <Link to="/projetos/$slug" params={{ slug: projetoDeApoio.slug }} hash={projetoDeApoio.secao} className={glass("gold", "sm", "hidden px-6 sm:inline-flex")}>
              Doe
            </Link>
            <button
              type="button"
              className={glass("light", "icon", "lg:hidden")}
              aria-expanded={mobile}
              aria-controls="menu-mobile"
              aria-label={mobile ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMobile((m) => !m)}
            >
              {mobile ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobile ? (
          <nav
            id="menu-mobile"
            aria-label="Navegação principal"
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-paper/10 px-5 pt-3 pb-8 sm:px-8 lg:hidden"
          >
            <ul className="space-y-1">
              <li>
                <Link to="/" activeOptions={{ exact: true }} className={cn(itemClass, "w-full px-2 text-base")}>
                  Inicial
                </Link>
              </li>
              {(
                [
                  ["quem", "Quem Somos"],
                  ["projetos", "Projetos"],
                ] as const
              ).map(([id, label]) => (
                <li key={id}>
                  {id === "projetos" ? (
                    <div className="flex items-center">
                      <Link to="/projetos" onClick={() => setMobile(false)} className={cn(itemClass, "flex-1 px-2 text-base")}>
                        {label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={mobileSub === id}
                        aria-controls={`mobile-${id}`}
                        aria-label={`Submenu de ${label}`}
                        onClick={() => setMobileSub((s) => (s === id ? null : id))}
                        className={cn(itemClass, "px-2")}
                      >
                        <ChevronDown
                          className={cn("size-5 transition-transform duration-300", mobileSub === id && "rotate-180")}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={mobileSub === id}
                      aria-controls={`mobile-${id}`}
                      onClick={() => setMobileSub((s) => (s === id ? null : id))}
                      className={cn(itemClass, "w-full justify-between px-2 text-base")}
                    >
                      {label}
                      <ChevronDown
                        className={cn("size-5 transition-transform duration-300", mobileSub === id && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                  {mobileSub === id ? (
                    <ul id={`mobile-${id}`} className="mb-2 ml-2 border-l border-gold/40 pl-3">
                      {id === "quem" ? <QuemSomosLinks className={subClass} /> : <ProjetosLinks className={subClass} />}
                    </ul>
                  ) : null}
                </li>
              ))}
              <li>
                <Link to="/noticias" className={cn(itemClass, "w-full px-2 text-base")}>
                  Notícias
                </Link>
              </li>
              <li>
                <Link to="/galeria" className={cn(itemClass, "w-full px-2 text-base")}>
                  Galeria
                </Link>
              </li>
              <li>
                <Link to="/contato" className={cn(itemClass, "w-full px-2 text-base")}>
                  Contato
                </Link>
              </li>
            </ul>
            <Link
              to="/projetos/$slug"
              params={{ slug: projetoDeApoio.slug }}
              hash={projetoDeApoio.secao}
              onClick={() => setMobile(false)}
              className={glass("gold", "md", "mt-5 w-full")}
            >
              Doe
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
