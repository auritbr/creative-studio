import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  BookOpenText,
  Contrast,
  Link2,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  Type,
  UnfoldHorizontal,
  X,
  type LucideIcon,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { glass } from "@/components/site/ui";
import { Dica, EVENTO_COOKIES, botaoFlutuante, interruptor, iconesSobreDourado } from "./shared";

type Config = {
  escala: number;
  contraste: boolean;
  cinza: boolean;
  links: boolean;
  dislexia: boolean;
  espacamento: boolean;
};

const PADRAO: Config = { escala: 100, contraste: false, cinza: false, links: false, dislexia: false, espacamento: false };
const CHAVE = "lira-acessibilidade";
const MIN = 80;
const MAX = 150;
const PASSO = 10;

// A fonte OpenDyslexic só é baixada quando a preferência é ligada.
let fonteDislexia: Promise<unknown> | undefined;
function carregarFonteDislexia() {
  fonteDislexia ??= Promise.all([
    import("@fontsource/opendyslexic/400.css"),
    import("@fontsource/opendyslexic/700.css"),
  ]).catch(() => {
    fonteDislexia = undefined;
  });
}

function aplicar(c: Config) {
  const html = document.documentElement;
  // Escala tipográfica relativa: o site usa rem, então o texto cresce sem zoom nem transform.
  html.style.fontSize = c.escala === 100 ? "" : `${c.escala}%`;
  const filtros = [c.contraste ? "contrast(1.12)" : "", c.cinza ? "grayscale(1)" : ""].filter(Boolean).join(" ");
  html.style.setProperty("--a11y-filter", filtros || "none");
  html.classList.toggle("a11y-contrast", c.contraste);
  html.classList.toggle("a11y-links", c.links);
  html.classList.toggle("a11y-dyslexia", c.dislexia);
  html.classList.toggle("a11y-spacing", c.espacamento);
  html.classList.remove("a11y-cursor", "a11y-motion");
  if (c.dislexia) carregarFonteDislexia();
}

const opcoes: { chave: Exclude<keyof Config, "escala">; rotulo: string; Icone: LucideIcon }[] = [
  { chave: "contraste", rotulo: "Alto contraste", Icone: Contrast },
  { chave: "cinza", rotulo: "Escala de cinza", Icone: Palette },
  { chave: "links", rotulo: "Destacar links", Icone: Link2 },
  { chave: "dislexia", rotulo: "Fonte para dislexia", Icone: BookOpenText },
  { chave: "espacamento", rotulo: "Espaçamento de texto", Icone: UnfoldHorizontal },
];

const botaoEscala = glass("frost", "sm", "min-h-[2.375rem] w-full rounded-[0.7rem] px-0");

export function AccessibilityPanel() {
  const [aberto, setAberto] = useState(false);
  const [config, setConfig] = useState<Config>(PADRAO);
  const carregado = useRef(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? "null") as Partial<Config> | null;
      if (salvo && typeof salvo === "object") {
        const escala = typeof salvo.escala === "number" ? Math.min(MAX, Math.max(MIN, salvo.escala)) : 100;
        setConfig({
          escala,
          contraste: salvo.contraste === true,
          cinza: salvo.cinza === true,
          links: salvo.links === true,
          dislexia: salvo.dislexia === true,
          espacamento: salvo.espacamento === true,
        });
      }
    } catch {
      /* preferências ilegíveis: mantém o padrão */
    }
    carregado.current = true;
  }, []);

  useEffect(() => {
    if (!carregado.current) return;
    aplicar(config);
    try {
      localStorage.setItem(CHAVE, JSON.stringify(config));
    } catch {
      /* sem armazenamento: vale só nesta visita */
    }
  }, [config]);

  // O modal de cookies e este painel nunca ficam abertos juntos.
  useEffect(() => {
    const fechar = () => setAberto(false);
    window.addEventListener(EVENTO_COOKIES, fechar);
    return () => window.removeEventListener(EVENTO_COOKIES, fechar);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto]);

  const escala = (d: number) => setConfig((c) => ({ ...c, escala: Math.min(MAX, Math.max(MIN, c.escala + d)) }));

  return (
    <>
      <button
        ref={botao}
        type="button"
        onClick={() => setAberto((a) => !a)}
        aria-expanded={aberto}
        aria-controls="painel-acessibilidade"
        aria-label="Opções de acessibilidade"
        className={botaoFlutuante("bottom-5", "gold")}
        style={iconesSobreDourado}
      >
        <Accessibility className="size-5" aria-hidden="true" />
        {!aberto ? <Dica>Acessibilidade</Dica> : null}
      </button>
      {aberto ? (
        <section
          id="painel-acessibilidade"
          aria-label="Opções de acessibilidade"
          className="a11y-panel border-navy/15 text-navy fixed bottom-[8.5rem] left-5 z-[56] flex max-h-[calc(100dvh-9.5rem)] w-[min(20rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.125rem] border bg-white shadow-lift max-sm:left-4"
        >
          <div className="bg-navy flex min-h-12 shrink-0 items-center justify-between gap-3 pr-2 pl-4 text-white">
            <h2 className="flex items-center gap-2 text-[0.9375rem] leading-tight font-semibold tracking-normal">
              <Accessibility className="size-[1.0625rem]" aria-hidden="true" />
              Acessibilidade
            </h2>
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar opções de acessibilidade"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-2.5 overflow-y-auto overscroll-contain p-4 text-[0.8125rem]">
            <div>
              <p className="flex items-center gap-2 font-semibold">
                <Type className="size-4 shrink-0" aria-hidden="true" />
                <span>
                  Tamanho da fonte <span aria-live="polite">({config.escala}%)</span>
                </span>
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button type="button" onClick={() => escala(-PASSO)} disabled={config.escala <= MIN} aria-label="Diminuir o tamanho da fonte" className={botaoEscala}>
                  <Minus className="size-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => escala(PASSO)} disabled={config.escala >= MAX} aria-label="Aumentar o tamanho da fonte" className={botaoEscala}>
                  <Plus className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <ul className="space-y-2.5">
              {opcoes.map(({ chave, rotulo, Icone }) => (
                <li key={chave}>
                  <label
                    htmlFor={`a11y-${chave}`}
                    className="bg-offwhite border-navy/12 hover:border-navy/30 flex min-h-10 cursor-pointer items-center gap-2.5 rounded-[0.7rem] border px-3 py-1.5 font-medium transition-colors"
                  >
                    <Icone className="size-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 flex-1 leading-snug">{rotulo}</span>
                    <Switch
                      id={`a11y-${chave}`}
                      checked={config[chave]}
                      onCheckedChange={(v) => setConfig((c) => ({ ...c, [chave]: v }))}
                      className={interruptor}
                    />
                  </label>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setConfig(PADRAO)}
              className="bg-offwhite border-navy/12 hover:border-navy/30 flex min-h-[2.375rem] w-full cursor-pointer items-center justify-center gap-2 rounded-[0.7rem] border px-3 py-1.5 font-medium transition-colors"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Restaurar configurações
            </button>
          </div>
        </section>
      ) : null}
    </>
  );
}
