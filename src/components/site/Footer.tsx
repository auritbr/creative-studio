import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, Globe } from "lucide-react";
import { linkWhatsapp, site, vazio } from "@/content/site";
import { StaffLines } from "@/components/music/Shapes";
import { Logo } from "./Header";
import { Container } from "./ui";

const link = "text-paper/75 hover:text-gold text-sm leading-normal transition-colors";
const tituloGrupo = "text-gold font-display text-xs font-semibold tracking-[0.2em] uppercase";
const tituloContato = "text-paper font-display text-sm font-semibold";

const icones: Record<string, typeof Globe> = { Instagram, Facebook, YouTube: Youtube, LinkedIn: Linkedin };

export function WhatsappGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/** Redes sociais oficiais configuradas em src/content/site.ts. */
export function RedesSociais({
  className,
  compacto = false,
  whatsapp = false,
  quadrado = false,
}: {
  className?: string;
  /** Rodapé: botões menores e nenhum aviso quando não há redes configuradas. */
  compacto?: boolean;
  whatsapp?: boolean;
  /** Fundos claros: botões quadrados de cantos arredondados em vidro fosco. */
  quadrado?: boolean;
}) {
  const ativas = site.redes.filter((r) => r.url);
  const wa = whatsapp ? linkWhatsapp() : null;
  if (ativas.length === 0 && !wa) {
    if (compacto) return null;
    return <p className={className ?? "text-paper/60 text-sm"}>Redes sociais: {vazio.toLowerCase()}.</p>;
  }
  const botao = quadrado
    ? "glass-btn glass-frost size-12 !rounded-[0.875rem]"
    : compacto
      ? "glass-btn glass-light size-9"
      : "glass-btn glass-light size-11";
  const icone = compacto && !quadrado ? "size-4" : "size-5";
  return (
    <ul className={quadrado ? "flex flex-wrap gap-3" : "flex flex-wrap gap-2"}>
      {ativas.map((r) => {
        const Icon = icones[r.nome] ?? Globe;
        return (
          <li key={r.nome}>
            <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${r.nome} da ${site.nome}`} className={botao}>
              <Icon className={icone} aria-hidden="true" />
            </a>
          </li>
        );
      })}
      {wa ? (
        <li>
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp da ${site.nome}`} className={botao}>
            <WhatsappGlyph className={icone} />
          </a>
        </li>
      ) : null}
    </ul>
  );
}

export function Footer() {
  const { email, telefone, whatsapp, endereco, enderecoLinhas } = site.contato;
  const wa = linkWhatsapp();
  const fone = telefone || whatsapp;
  const temRedes = site.redes.some((r) => r.url) || wa !== null;
  const temContato = Boolean(email || fone || endereco) || temRedes;
  const { razaoSocial, cnpj } = site.juridico;
  const juridico = [cnpj ? `CNPJ: ${cnpj}` : "", razaoSocial].filter(Boolean).join(" - ");
  // A linha de contato acompanha as colunas de cima e se redistribui conforme os dados configurados.
  const grupos = [email, fone, endereco, temRedes].filter(Boolean).length;
  const gradeContato =
    grupos >= 4
      ? "sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]"
      : grupos === 3
        ? "sm:grid-cols-2 lg:grid-cols-[1.4fr_2fr_1fr]"
        : "sm:grid-cols-2 lg:grid-cols-[1.4fr_3fr]";

  return (
    <footer className="bg-navy-deep text-paper border-paper/15 relative overflow-hidden border-t">
      <StaffLines className="text-paper/10 absolute inset-x-0 top-0 h-28 w-full" />
      <StaffLines variant="rise" className="text-gold/15 absolute inset-x-0 bottom-0 h-36 w-full" />
      <Container className="relative pt-8 pb-5">
        <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-x-12">
          <div className="col-span-full lg:col-span-1">
            <Logo />
          </div>

          <nav aria-label="Institucional">
            <h2 className={tituloGrupo}>Institucional</h2>
            <ul className="mt-3 space-y-1.5 text-sm leading-normal">
              <li><Link to="/quem-somos" className={link}>Quem Somos</Link></li>
              <li><Link to="/quem-somos/equipe" className={link}>Equipe</Link></li>
              <li><Link to="/quem-somos/transparencia" className={link}>Transparência</Link></li>
              <li><Link to="/projetos" className={link}>Projetos</Link></li>
            </ul>
          </nav>

          <nav aria-label="Navegação do rodapé">
            <h2 className={tituloGrupo}>Navegação</h2>
            <ul className="mt-3 space-y-1.5 text-sm leading-normal">
              <li><Link to="/" className={link}>Inicial</Link></li>
              <li><Link to="/noticias" className={link}>Notícias</Link></li>
              <li><Link to="/galeria" className={link}>Galeria de Fotos</Link></li>
              <li><Link to="/contato" className={link}>Contato</Link></li>
            </ul>
          </nav>

          <nav aria-label="Legal" className="col-span-2 sm:col-span-1">
            <h2 className={tituloGrupo}>Legal</h2>
            <ul className="mt-3 space-y-1.5 text-sm leading-normal">
              <li><Link to="/politica-de-privacidade" className={link}>Política de Privacidade</Link></li>
              <li><Link to="/termos-de-uso" className={link}>Termos de Uso</Link></li>
              <li><Link to="/politica-de-cookies" className={link}>Política de Cookies</Link></li>
              <li><Link to="/acessibilidade" className={link}>Declaração de Acessibilidade</Link></li>
            </ul>
          </nav>
        </div>

        {temContato ? (
          <div className={`border-paper/15 mt-6 grid grid-cols-1 gap-x-8 gap-y-5 border-t pt-5 lg:gap-x-12 ${gradeContato}`}>
            {email ? (
              <div>
                <h2 className={tituloContato}>E-mail</h2>
                <a href={`mailto:${email}`} className={`${link} mt-1.5 block break-words`}>{email}</a>
              </div>
            ) : null}
            {fone ? (
              <div>
                <h2 className={tituloContato}>Telefone / WhatsApp</h2>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className={`${link} mt-1.5 block`}>{fone}</a>
                ) : (
                  <p className="text-paper/75 mt-1.5 text-sm">{fone}</p>
                )}
              </div>
            ) : null}
            {endereco ? (
              <div>
                <h2 className={tituloContato}>Endereço</h2>
                <p className="text-paper/75 mt-1.5 text-sm leading-normal">
                  {enderecoLinhas.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </p>
              </div>
            ) : null}
            {temRedes ? (
              <div>
                <h2 className={tituloContato}>Conecte-se</h2>
                <div className="mt-2.5">
                  <RedesSociais compacto whatsapp />
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="border-paper/15 text-paper/60 mt-5 space-y-0.5 border-t px-12 pt-5 text-center text-xs leading-relaxed sm:px-0">
          {juridico ? <p>{juridico}</p> : null}
          <p>
            © {new Date().getFullYear()} {razaoSocial || site.nome}. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{" "}
            <a href="https://www.aurit.com.br" target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-gold font-semibold underline-offset-4 transition-colors hover:underline">
              Aurit
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
