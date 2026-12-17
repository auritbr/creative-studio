import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "@tanstack/react-router";
import { Cookie, X } from "lucide-react";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
import { Switch } from "@/components/ui/switch";
import { glass } from "@/components/site/ui";

const EVENTO = "abrir-cookies";
const ROTAS_DE_POLITICA = ["/politica-de-cookies", "/politica-de-privacidade", "/termos-de-uso"];

export function abrirPreferenciasDeCookies() {
  window.dispatchEvent(new Event(EVENTO));
}

type Modo = "fechado" | "aviso" | "preferencias";

export function CookieConsent() {
  const { pathname } = useLocation();
  const [modo, setModo] = useState<Modo>("fechado");
  const [pendente, setPendente] = useState(false); // ainda sem escolha: o aviso não pode ser dispensado
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [montado, setMontado] = useState(false);
  const painel = useRef<HTMLDivElement>(null);

  const emPolitica = ROTAS_DE_POLITICA.includes(pathname);
  const aberto = modo !== "fechado";
  const bloqueia = aberto && !(pendente && emPolitica);

  useEffect(() => {
    setMontado(true);
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    let vivo = true;
    const verificar = () => {
      void needsAnswer(["analytics"]).then((precisa) => {
        if (!vivo) return;
        setPendente(precisa);
        if (precisa) setModo((m) => (m === "fechado" ? "aviso" : m));
      });
    };
    verificar();
    const abrir = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setModo("preferencias");
    };
    window.addEventListener(EVENTO, abrir);
    const parar = onConsentChange(verificar);
    return () => {
      vivo = false;
      window.removeEventListener(EVENTO, abrir);
      parar();
    };
  }, []);

  // Enquanto o aviso bloqueia a página: resto do site inerte, sem rolagem, foco dentro do painel.
  useEffect(() => {
    if (!bloqueia) return;
    const shell = document.getElementById("site-shell");
    shell?.setAttribute("inert", "");
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    painel.current?.focus();
    return () => {
      shell?.removeAttribute("inert");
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

  useEffect(() => {
    if (!aberto || pendente) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModo("fechado");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto, pendente]);

  const escolher = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice });
    setPendente(false);
    setModo("fechado");
  };

  if (!montado) return null;

  const conteudo = aberto ? (
    <div
      className={
        bloqueia
          ? "bg-graphite/60 fixed inset-0 z-[90] flex items-end justify-center overflow-y-auto p-4 backdrop-blur-sm sm:items-center"
          : "pointer-events-none fixed inset-x-0 bottom-0 z-[90] flex justify-center p-4"
      }
    >
      <div
        ref={painel}
        tabIndex={-1}
        {...(bloqueia
          ? { role: "dialog", "aria-modal": true, "aria-labelledby": "cookies-titulo" }
          : { role: "region", "aria-labelledby": "cookies-titulo" })}
        className="glass-panel-light text-navy pointer-events-auto w-full max-w-xl rounded-[2rem] p-6 outline-hidden sm:p-8"
        style={{ background: "color-mix(in oklab, var(--paper) 94%, transparent)" }}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="cookies-titulo" className="text-2xl font-extrabold">
            {modo === "aviso" ? "Sua privacidade" : "Configurações de cookies"}
          </h2>
          {!pendente ? (
            <button type="button" onClick={() => setModo("fechado")} aria-label="Fechar" className={glass("frost", "sm", "size-10 px-0")}>
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {modo === "aviso" ? (
          <>
            <p className="text-navy/85 mt-4 text-sm">
              Contamos as visitas sem identificar você. Se aceitar, também medimos cliques. Isso nos ajuda a melhorar o
              site. Saiba mais na{" "}
              <Link to="/politica-de-privacidade" className="font-semibold underline underline-offset-4">
                Política de Privacidade
              </Link>{" "}
              e na{" "}
              <Link to="/politica-de-cookies" className="font-semibold underline underline-offset-4">
                Política de Cookies
              </Link>
              .
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => escolher("denied")} className={glass("dark", "md", "w-full whitespace-normal")}>
                Rejeitar não essenciais
              </button>
              <button type="button" onClick={() => escolher("granted")} className={glass("dark", "md", "w-full whitespace-normal")}>
                Aceitar todos
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnalytics(readChoice("analytics") === "granted");
                setModo("preferencias");
              }}
              className="text-navy/80 hover:text-navy mt-4 min-h-11 w-full cursor-pointer text-sm font-semibold underline underline-offset-4"
            >
              Personalizar preferências
            </button>
          </>
        ) : (
          <>
            {gpc ? (
              <p className="bg-offwhite mt-4 rounded-2xl p-4 text-sm">
                O sinal de privacidade do seu navegador está ativo e é respeitado: as opções abaixo permanecem
                desligadas.
              </p>
            ) : null}
            <ul className="mt-5 space-y-3">
              <li className="border-border flex items-start justify-between gap-4 rounded-2xl border p-4">
                <div>
                  <p className="font-display font-bold">Necessários</p>
                  <p className="text-navy/75 mt-1 text-sm">
                    Indispensáveis ao funcionamento do site. Contamos as visitas sem identificar você.
                  </p>
                </div>
                <span className="text-teal shrink-0 text-xs font-bold tracking-[0.12em] uppercase">Sempre ativos</span>
              </li>
              <li className="border-border flex items-start justify-between gap-4 rounded-2xl border p-4">
                <div>
                  <label htmlFor="cookies-analytics" className="font-display font-bold">
                    Análise de uso, fornecida pela Lovable
                  </label>
                  <p className="text-navy/75 mt-1 text-sm">Mede cliques para ajudar a melhorar o site.</p>
                </div>
                <Switch
                  id="cookies-analytics"
                  checked={!gpc && analytics}
                  disabled={gpc}
                  onCheckedChange={setAnalytics}
                  className="mt-1 shrink-0"
                />
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm">
                <Link to="/politica-de-privacidade" className="font-semibold underline underline-offset-4">
                  Política de Privacidade
                </Link>
                {" · "}
                <Link to="/politica-de-cookies" className="font-semibold underline underline-offset-4">
                  Política de Cookies
                </Link>
              </p>
              <button type="button" onClick={() => escolher(!gpc && analytics ? "granted" : "denied")} className={glass("dark", "md")}>
                Salvar preferências
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  ) : null;

  return (
    <>
      {!aberto ? (
        <button
          type="button"
          onClick={abrirPreferenciasDeCookies}
          aria-label="Configurações de cookies"
          title="Configurações de cookies"
          className={glass("dark", "icon", "fixed bottom-[4.75rem] left-4 z-[55]")}
        >
          <Cookie className="size-5" aria-hidden="true" />
        </button>
      ) : null}
      {conteudo ? createPortal(conteudo, document.body) : null}
    </>
  );
}
