import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Globe } from "lucide-react";
import { site, vazio } from "@/content/site";
import { projetos } from "@/content/projects";
import { StaffLines } from "@/components/music/Shapes";
import { Logo } from "./Header";
import { Container } from "./ui";
import { abrirPreferenciasDeCookies } from "@/components/floating/CookieConsent";

const link = "text-paper/75 hover:text-gold text-sm transition-colors";

export function RedesSociais({ className }: { className?: string }) {
  const icones: Record<string, typeof Globe> = { Instagram, Facebook, YouTube: Youtube };
  const ativas = site.redes.filter((r) => r.url);
  if (ativas.length === 0) {
    return <p className={className ?? "text-paper/60 text-sm"}>Redes sociais: {vazio.toLowerCase()}.</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {ativas.map((r) => {
        const Icon = icones[r.nome] ?? Globe;
        return (
          <li key={r.nome}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${r.nome} da ${site.nome}`}
              className="glass-btn glass-light size-11"
            >
              <Icon className="size-5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-paper relative overflow-hidden">
      <StaffLines className="text-paper/15 absolute inset-x-0 top-0 h-40 w-full" />
      <StaffLines variant="rise" className="text-gold/20 absolute inset-x-0 bottom-10 h-48 w-full" />
      <Container className="relative pt-24 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="text-paper/70 mt-6 max-w-sm text-sm">{site.apresentacao}</p>
            <div className="mt-6">
              <RedesSociais />
            </div>
          </div>

          <nav aria-label="Links rápidos">
            <h2 className="text-gold text-xs font-bold tracking-[0.2em] uppercase">Institucional</h2>
            <ul className="mt-5 space-y-3">
              <li><Link to="/" className={link}>Inicial</Link></li>
              <li><Link to="/quem-somos" className={link}>Quem Somos</Link></li>
              <li><Link to="/quem-somos/equipe" className={link}>Equipe</Link></li>
              <li><Link to="/quem-somos/transparencia" className={link}>Transparência</Link></li>
              <li><Link to="/contato" className={link}>Contato</Link></li>
            </ul>
          </nav>

          <nav aria-label="Projetos">
            <h2 className="text-gold text-xs font-bold tracking-[0.2em] uppercase">Projetos</h2>
            <ul className="mt-5 space-y-3">
              <li><Link to="/projetos" className={link}>Todos os Projetos</Link></li>
              {projetos.map((p) => (
                <li key={p.slug}>
                  <Link to="/projetos/$slug" params={{ slug: p.slug }} className={link}>{p.nome}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Acompanhe">
            <h2 className="text-gold text-xs font-bold tracking-[0.2em] uppercase">Acompanhe</h2>
            <ul className="mt-5 space-y-3">
              <li><Link to="/noticias" className={link}>Notícias</Link></li>
              <li><Link to="/galeria" className={link}>Galeria de Fotos</Link></li>
              <li><Link to="/politica-de-privacidade" className={link}>Política de Privacidade</Link></li>
              <li><Link to="/politica-de-cookies" className={link}>Política de Cookies</Link></li>
              <li><Link to="/acessibilidade" className={link}>Declaração de Acessibilidade</Link></li>
              <li>
                <button type="button" onClick={abrirPreferenciasDeCookies} className={`${link} cursor-pointer text-left`}>
                  Configurações de cookies
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-paper/15 mt-14 rounded-3xl border border-dashed px-6 py-6">
          <p className="text-paper/60 text-xs font-semibold tracking-[0.18em] uppercase">Identificação institucional</p>
          <p className="text-paper/60 mt-2 text-sm">
            Espaço reservado para os logotipos e identificações institucionais oficiais.
          </p>
        </div>

        <div className="border-paper/15 text-paper/60 mt-10 flex flex-col gap-3 border-t px-14 pt-8 pb-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.nomeCompleto}. Todos os direitos reservados.
          </p>
          <p>Imagens ilustrativas até a publicação dos registros oficiais.</p>
        </div>
      </Container>
    </footer>
  );
}
