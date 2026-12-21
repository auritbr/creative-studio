import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalDocument } from "@/components/site/LegalDocument";
import { politicaDePrivacidade } from "@/content/legal/politicaDePrivacidade";

const intro = "Conheça como a Associação Musical Lira Santa Rita de Viçosa coleta, utiliza e protege os dados pessoais tratados em seus canais digitais.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({ meta: seo("Política de Privacidade", intro) }),
  component: () => <LegalDocument title="Política de Privacidade" intro={intro} documento={politicaDePrivacidade} />,
});
