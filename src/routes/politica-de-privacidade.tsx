import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

const intro = "Como a Lira Santa Rita de Viçosa trata os dados pessoais de quem visita este site.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({ meta: seo("Política de Privacidade", intro) }),
  component: () => (
    <LegalPage title="Política de Privacidade" intro={intro}>
      <p>
        <strong>Modelo inicial.</strong> Este texto descreve o funcionamento atual do site e deve ser revisado e
        aprovado pela instituição antes da publicação, com a identificação do responsável pelo tratamento dos dados.
      </p>
      <h2>Dados que você nos envia</h2>
      <p>
        Ao usar o formulário da página de <Link to="/contato">Contato</Link>, você informa nome completo, e-mail,
        telefone (opcional), assunto e mensagem. Esses dados são usados apenas para responder à sua solicitação.
      </p>
      <h2>Dados de navegação</h2>
      <p>
        Contamos as visitas ao site sem identificar você. Com o seu consentimento, também medimos cliques. Você pode
        alterar essa escolha a qualquer momento em “Configurações de cookies”, no rodapé. Os detalhes estão na{" "}
        <Link to="/politica-de-cookies">Política de Cookies</Link>.
      </p>
      <h2>Serviços de terceiros</h2>
      <ul>
        <li>VLibras, do Governo Federal, para tradução do conteúdo para a Língua Brasileira de Sinais.</li>
        <li>Google Fonts, para o carregamento das fontes tipográficas.</li>
        <li>WhatsApp, quando você escolhe iniciar uma conversa pelo botão do site.</li>
      </ul>
      <h2>Seus direitos</h2>
      <p>
        Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a confirmação do
        tratamento, o acesso, a correção ou a eliminação dos seus dados. Os pedidos podem ser feitos pela página de{" "}
        <Link to="/contato">Contato</Link>.
      </p>
    </LegalPage>
  ),
});
