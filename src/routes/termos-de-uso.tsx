import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalDocument } from "@/components/site/LegalDocument";
import { termosDeUso } from "@/content/legal/termosDeUso";

const intro = "Conheça as condições para acesso e utilização dos ambientes digitais da Associação Lira Santa Rita de Viçosa.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({ meta: seo("Termos de Uso", intro) }),
  component: () => <LegalDocument title="Termos de Uso" intro={intro} documento={termosDeUso} />,
});
