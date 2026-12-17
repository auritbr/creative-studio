import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "@tanstack/react-router";
import { Cookie, X } from "lucide-react";
import { onConsentChange } from "@/lib/consent";
import { lerPreferencias, precisaEscolher, salvarPreferencias, type Preferencias } from "@/lib/cookie-preferences";
import { Switch } from "@/components/ui/switch";
import { glass } from "@/components/site/ui";
import { Dica, EVENTO_COOKIES, botaoFlutuante, interruptor } from "./shared";

const ROTAS_DE_POLITICA = ["/politica-de-privacidade", "/termos-de-uso"];
const FOCAVEIS = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function abrirPreferenciasDeCookies() {
  window.dispatchEvent(new Event(EVENTO_COOKIES));
}

type Modo = "fechado" | "aviso" | "preferencias";

const categorias: { chave: keyof Preferencias; titulo: string; descricao: string }[] = [
  {
    chave: "analise",
    titulo: "Cookies de análise",
    descricao:
      "Ajudam a entender como os visitantes utilizam o site para melhorar a navegação, o conteúdo e o desempenho.",
  },
  {
    chave: "marketing",
    titulo: "Cookies de marketing",
    descricao: "Podem ser usados para personalizar comunicações e campanhas, quando aplicável.",
  },
];

const cartao = "bg-offwhite border-navy/12 rounded-[0.8rem] border p-3.5";
const acao = glass("frost", "sm", "min-h-10 w-full rounded-[0.7rem] px-2 text-[0.8125rem] whitespace-normal");

export function CookieConsent() {
  const { pathname } = useLocation();
  const [modo, setModo] = useState<Modo>("fechado");
  const [pendente, setPendente] = useState(false); // ainda sem escolha: o aviso inicial não pode ser dispensado
  const [prefs, setPrefs] = useState<Preferencias>({ analise: false, marketing: false });
  const [gpc, setGpc] = useState(false);
  const [montado, setMontado] = useState(false);
  const painel = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const origem = useRef<HTMLElement | null>(null);

  const emPolitica = ROTAS_DE_POLITICA.includes(pathname);
  const aberto = modo !== "fechado";
  // As preferências são sempre um modal; o aviso inicial vira painel simples nas páginas de política.
  const bloqueia = modo === "preferencias" || (modo === "aviso" && !emPolitica);

  const abrirPreferencias = useCallback(() => {
    origem.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPrefs(lerPreferencias());
    setModo("preferencias");
  }, []);

  useEffect(() => {
    setMontado(true);
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    let vivo = true;
    const verificar = () => {
      void precisaEscolher().then((precisa) => {
        if (!vivo) return;
        setPendente(precisa);
        if (precisa) setModo((m) => (m === "fechado" ? "aviso" : m));
      });
    };
    verificar();
    window.addEventListener(EVENTO_COOKIES, abrirPreferencias);
    const parar = onConsentChange(verificar);
    return () => {
      vivo = false;
      window.removeEventListener(EVENTO_COOKIES, abrirPreferencias);
      parar();
    };
  }, [abrirPreferencias]);

  // Fechar nunca vale como consentimento: nada é salvo; sem escolha anterior, o aviso inicial volta.
  const fechar = useCallback(() => {
    setModo(pendente ? "aviso" : "fechado");
    const alvo = origem.current?.isConnected ? origem.current : botao.current;
    origem.current = null;
    if (!pendente) requestAnimationFrame(() => alvo?.focus({ preventScroll: true }));
  }, [pendente]);

  const salvar = (escolha: Preferencias) => {
    setPrefs(salvarPreferencias(escolha));
    setPendente(false);
    setModo("fechado");
    const alvo = origem.current?.isConnected ? origem.current : botao.current;
    origem.current = null;
    requestAnimationFrame(() => alvo?.focus({ preventScroll: true }));
  };

  // Enquanto bloqueia a página: resto do site inerte, rolagem travada na posição atual, foco no painel.
  useEffect(() => {
    if (!bloqueia) return;
    const shell = document.getElementById("site-shell");
    const html = document.documentElement;
    shell?.setAttribute("inert", "");
    html.classList.add("cookies-open");
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    painel.current?.focus({ preventScroll: true });
    return () => {
      shell?.removeAttribute("inert");
      html.classList.remove("cookies-open");
      document.body.style.overflow = overflow;
    };
  }, [bloqueia, modo]);

  // Nas páginas de política o aviso é um painel simples e nunca cobre o fim do texto.
  useEffect(() => {
    if (!aberto || bloqueia) return;
    const el = painel.current;
    if (!el) return;
    const aplicar = () => {
      document.body.style.paddingBottom = `${el.offsetHeight + 24}px`;
    };
    aplicar();
    const ro = new ResizeObserver(aplicar);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [aberto, bloqueia, modo]);

  // Teclado: Esc fecha as preferências; Tab circula dentro do painel enquanto ele bloqueia a página.
  useEffect(() => {
    if (!bloqueia) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modo === "preferencias") {
        e.preventDefault();
        fechar();
        return;
      }
      if (e.key !== "Tab") return;
      const el = painel.current;
      if (!el) return;
      const itens = Array.from(el.querySelectorAll<HTMLElement>(FOCAVEIS));
      const primeiro = itens[0];
      const ultimo = itens[itens.length - 1];
      if (!primeiro || !ultimo) return;
      const ativo = document.activeElement;
      if (e.shiftKey && (ativo === primeiro || ativo === el || !el.contains(ativo))) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && (ativo === ultimo || !el.contains(ativo))) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bloqueia, modo, fechar]);

  if (!montado) return null;

  const aviso = (
    <div
      ref={painel}
      tabIndex={-1}
      {...(bloqueia
        ? { role: "dialog", "aria-modal": true, "aria-labelledby": "cookies-titulo" }
        : { role: "region", "aria-labelledby": "cookies-titulo" })}
      className="glass-panel-light text-navy pointer-events-auto w-full max-w-xl rounded-[1.5rem] p-6 outline-hidden sm:p-7"
      style={{ background: "color-mix(in oklab, var(--paper) 96%, transparent)" }}
    >
      <h2 id="cookies-titulo" className="flex items-center gap-2.5 text-xl font-bold tracking-normal">
        <Cookie className="size-5 shrink-0" aria-hidden="true" />
        Sua privacidade
      </h2>
      <p className="text-navy/85 mt-3 text-sm leading-[1.6]">
        Contamos as visitas sem identificar você. Se aceitar, também medimos cliques. Isso nos ajuda a melhorar o site.
        Saiba mais na{" "}
        <Link to="/politica-de-privacidade" className="font-semibold underline underline-offset-4">
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        <button type="button" onClick={() => salvar({ analise: false, marketing: false })} className={glass("dark", "md", "w-full whitespace-normal")}>
          Rejeitar opcionais
        </button>
        <button type="button" onClick={() => salvar({ analise: true, marketing: true })} className={glass("dark", "md", "w-full whitespace-normal")}>
          Aceitar todos
        </button>
      </div>
      <button type="button" onClick={abrirPreferencias} className={glass("frost", "md", "mt-2.5 w-full whitespace-normal")}>
        Personalizar preferências
      </button>
    </div>
  );

  const preferencias = (
    <div
      ref={painel}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookies-titulo"
      aria-describedby="cookies-descricao"
      onClick={(e) => e.stopPropagation()}
      className="text-navy flex max-h-[calc(100dvh-2rem)] w-full max-w-[29.5rem] flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-lift outline-hidden"
    >
      <div className="border-navy/12 flex shrink-0 items-center justify-between gap-3 border-b py-3 pr-3 pl-5">
        <h2 id="cookies-titulo" className="flex items-center gap-2.5 text-[1.0625rem] leading-tight font-bold tracking-normal">
          <Cookie className="size-[1.1875rem] shrink-0" aria-hidden="true" />
          Preferências de Cookies
        </h2>
        <button
          type="button"
          onClick={fechar}
          aria-label="Fechar preferências de cookies"
          className="text-navy/80 hover:bg-navy/8 hover:text-navy inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
        >
          <X className="size-[1.125rem]" aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-y-auto overscroll-contain p-5">
        <p id="cookies-descricao" className="text-muted-foreground mb-[1.125rem] text-sm leading-[1.6]">
          Usamos cookies para melhorar sua experiência e entender como o site é utilizado. Você pode aceitar todos os
          cookies, rejeitar os opcionais ou salvar suas preferências.
        </p>
        {gpc ? (
          <p className="bg-offwhite border-navy/12 mb-3 rounded-[0.8rem] border p-3 text-[0.8125rem] leading-normal">
            O sinal de privacidade do seu navegador está ativo e é respeitado: as categorias opcionais permanecem
            desligadas.
          </p>
        ) : null}
        <ul className="space-y-3">
          <li className={cartao}>
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-[0.9375rem] leading-snug font-semibold">Cookies necessários</p>
              <span className="text-teal shrink-0 text-xs font-semibold">Sempre ativos</span>
            </div>
            <p className="text-muted-foreground mt-1 text-[0.8125rem] leading-normal">
              Essenciais para o funcionamento do site. Não podem ser desativados.
            </p>
          </li>
          {categorias.map(({ chave, titulo, descricao }) => (
            <li key={chave} className={cartao}>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor={`cookies-${chave}`} className="font-display cursor-pointer text-[0.9375rem] leading-snug font-semibold">
                  {titulo}
                </label>
                <Switch
                  id={`cookies-${chave}`}
                  checked={!gpc && prefs[chave]}
                  disabled={gpc}
                  onCheckedChange={(v) => setPrefs((p) => ({ ...p, [chave]: v }))}
                  aria-describedby={`cookies-${chave}-descricao`}
                  className={interruptor}
                />
              </div>
              <p id={`cookies-${chave}-descricao`} className="text-muted-foreground mt-1 text-[0.8125rem] leading-normal">
                {descricao}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-navy/12 shrink-0 border-t px-5 pt-4 pb-4">
        <div className="grid gap-2 sm:grid-cols-3">
          <button type="button" onClick={() => salvar({ analise: false, marketing: false })} className={acao}>
            Rejeitar opcionais
          </button>
          <button type="button" onClick={() => salvar(gpc ? { analise: false, marketing: false } : prefs)} className={acao}>
            Salvar preferências
          </button>
          <button type="button" onClick={() => salvar({ analise: true, marketing: true })} className={acao}>
            Aceitar todos
          </button>
        </div>
        <p className="text-muted-foreground mt-3 text-center text-xs">
          Saiba mais em{" "}
          <Link to="/politica-de-privacidade" hash="secao-15" onClick={fechar} className="text-navy font-semibold underline underline-offset-4">
            Cookies e tecnologias semelhantes
          </Link>
          , na Política de Privacidade.
        </p>
      </div>
    </div>
  );

  const conteudo = aberto ? (
    <div
      onClick={modo === "preferencias" ? fechar : undefined}
      className={
        bloqueia
          ? "fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
          : "pointer-events-none fixed inset-x-0 bottom-0 z-[90] flex justify-center p-4"
      }
    >
      {modo === "preferencias" ? preferencias : aviso}
    </div>
  ) : null;

  return (
    <>
      <button
        ref={botao}
        type="button"
        onClick={abrirPreferenciasDeCookies}
        aria-label="Preferências de cookies"
        aria-haspopup="dialog"
        aria-hidden={bloqueia || undefined}
        tabIndex={bloqueia ? -1 : undefined}
        className={botaoFlutuante("bottom-[4.75rem]")}
      >
        <Cookie className="size-5" aria-hidden="true" />
        <Dica>Cookies</Dica>
      </button>
      {conteudo ? createPortal(conteudo, document.body) : null}
    </>
  );
}
