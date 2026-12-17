import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { linkWhatsapp } from "@/content/site";
import { glass } from "@/components/site/ui";

const whatsappClass = glass("light", "icon", "fixed right-4 bottom-4 z-[55] size-14");
const whatsappStyle = {
  "--g-bg": "color-mix(in oklab, #25D366 88%, transparent)",
  "--g-bg-hover": "#25D366",
  "--g-border": "color-mix(in oklab, white 35%, transparent)",
  "--g-shadow": "color-mix(in oklab, #128C7E 40%, transparent)",
} as React.CSSProperties;

/** Botão do WhatsApp: abre a conversa com o número oficial quando configurado em src/content/site.ts. */
export function WhatsappButton() {
  const href = linkWhatsapp(true);
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Fale conosco pelo WhatsApp" title="Fale conosco pelo WhatsApp" className={whatsappClass} style={whatsappStyle}>
        <MessageCircle className="size-6" strokeWidth={1.9} aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link to="/contato" aria-label="WhatsApp ainda não informado: abrir a página de contato" title="Fale conosco" className={whatsappClass} style={whatsappStyle}>
      <MessageCircle className="size-6" strokeWidth={1.9} aria-hidden="true" />
    </Link>
  );
}

type VLibrasWindow = Window & { __vlibras?: boolean };

/**
 * Integração oficial do VLibras (tradução para Libras), carregada do portal gov.br.
 * O próprio script oficial cria o botão de acesso na lateral direita, centralizado verticalmente.
 */
export function VLibras() {
  useEffect(() => {
    const w = window as VLibrasWindow;
    if (w.__vlibras) return;
    w.__vlibras = true;
    const script = document.createElement("script");
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);
  return null;
}
