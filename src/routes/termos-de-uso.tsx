import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalDocument } from "@/components/site/LegalDocument";
import { termosDeUso } from "@/content/legal/termosDeUso";

const intro = "Conheça as condições e orientações que regem o acesso e a utilização dos canais digitais da Associação Musical Lira Santa Rita de Viçosa.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({ meta: seo("Termos de Uso", intro) }),
  component: () => <LegalDocument title="Termos de Uso" intro={intro} documento={termosDeUso} />,
});
