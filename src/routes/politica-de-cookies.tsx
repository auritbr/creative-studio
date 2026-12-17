import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";
import { abrirPreferenciasDeCookies } from "@/components/floating/CookieConsent";

const intro = "Quais cookies e tecnologias semelhantes este site utiliza e como você controla o seu uso.";

function Pagina() {
  return (
    <LegalPage title="Política de Cookies" intro={intro}>
      <p>
        <strong>Modelo inicial.</strong> Este texto descreve o funcionamento atual do site e deve ser revisado pela
        instituição antes da publicação.
      </p>
      <h2>Necessários</h2>
      <p>
        São indispensáveis ao funcionamento e à segurança do site e não podem ser desativados. Incluem o registro das
        suas escolhas de cookies e de acessibilidade, guardado no seu próprio navegador, e a contagem de visitas feita
        sem identificar você.
      </p>
      <h2>Análise de uso</h2>
      <p>
        Fornecida pela Lovable, mede cliques para ajudar a melhorar o site. Só é ativada se você aceitar e pode ser
        desligada a qualquer momento.
      </p>
      <h2>Como alterar a sua escolha</h2>
      <p>
        Use o botão de cookies, no canto inferior esquerdo de qualquer página, ou o link “Configurações de cookies” no
        rodapé.
      </p>
      <p>
        <button type="button" onClick={abrirPreferenciasDeCookies} className="glass-btn glass-dark min-h-12 px-6">
          Abrir configurações de cookies
        </button>
      </p>
    </LegalPage>
  );
}

export const Route = createFileRoute("/politica-de-cookies")({
  head: () => ({ meta: seo("Política de Cookies", intro) }),
  component: Pagina,
});
