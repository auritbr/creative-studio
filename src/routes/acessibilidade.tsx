import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

const intro = "O compromisso da Lira Santa Rita de Viçosa com um site que todas as pessoas possam usar.";

export const Route = createFileRoute("/acessibilidade")({
  head: () => ({ meta: seo("Declaração de Acessibilidade", intro) }),
  component: () => (
    <LegalPage title="Declaração de Acessibilidade" intro={intro}>
      <h2>Nosso compromisso</h2>
      <p>
        Este site foi desenvolvido tendo como referência as Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2,
        nível AA. A conformidade ainda não foi verificada por auditoria independente.
      </p>
      <h2>Recursos disponíveis</h2>
      <ul>
        <li>Navegação por teclado, com indicação visível de foco e atalho para ir direto ao conteúdo.</li>
        <li>Textos alternativos nas imagens e estrutura de títulos para leitores de tela.</li>
        <li>
          Painel de acessibilidade, no canto inferior esquerdo: tamanho do texto, alto contraste, escala de cinza,
          destaque de links, espaçamento de texto, cursor ampliado e redução de animações.
        </li>
        <li>VLibras, na lateral direita, para tradução do conteúdo para a Língua Brasileira de Sinais.</li>
        <li>Respeito à preferência de movimento reduzido configurada no seu dispositivo.</li>
      </ul>
      <h2>Encontrou uma barreira?</h2>
      <p>
        Conte para nós pela página de <Link to="/contato">Contato</Link>. Sua mensagem ajuda a melhorar o site.
      </p>
    </LegalPage>
  ),
});
