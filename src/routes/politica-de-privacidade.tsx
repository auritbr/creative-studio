import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalDocument } from "@/components/site/LegalDocument";
import { politicaDePrivacidade } from "@/content/legal/politicaDePrivacidade";

const intro = "Entenda como as informações pessoais são tratadas nos canais digitais da Associação Lira Santa Rita de Viçosa.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({ meta: seo("Política de Privacidade", intro) }),
  component: () => <LegalDocument title="Política de Privacidade" intro={intro} documento={politicaDePrivacidade} />,
});
