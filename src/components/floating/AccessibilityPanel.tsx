import { useEffect, useRef, useState } from "react";
import { Accessibility, Minus, Plus, RotateCcw, X } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { glass } from "@/components/site/ui";

type Config = {
  escala: number;
  contraste: boolean;
  cinza: boolean;
  links: boolean;
  espacamento: boolean;
  cursor: boolean;
  movimento: boolean;
};

const PADRAO: Config = { escala: 100, contraste: false, cinza: false, links: false, espacamento: false, cursor: false, movimento: false };
const CHAVE = "lira-acessibilidade";
const MIN = 90;
const MAX = 150;

function aplicar(c: Config) {
  const html = document.documentElement;
  html.style.fontSize = c.escala === 100 ? "" : `${c.escala}%`;
  const filtros = [c.contraste ? "contrast(1.3)" : "", c.cinza ? "grayscale(1)" : ""].filter(Boolean).join(" ");
  html.style.setProperty("--a11y-filter", filtros || "none");
  html.classList.toggle("a11y-contrast", c.contraste);
  html.classList.toggle("a11y-links", c.links);
  html.classList.toggle("a11y-spacing", c.espacamento);
  html.classList.toggle("a11y-cursor", c.cursor);
  html.classList.toggle("a11y-motion", c.movimento);
}

const opcoes: { chave: Exclude<keyof Config, "escala">; rotulo: string }[] = [
  { chave: "contraste", rotulo: "Alto contraste" },
  { chave: "cinza", rotulo: "Escala de cinza" },
  { chave: "links", rotulo: "Destacar links" },
  { chave: "espacamento", rotulo: "Espaçamento de texto" },
  { chave: "cursor", rotulo: "Cursor ampliado" },
  { chave: "movimento", rotulo: "Reduzir animações" },
];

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
        setConfig({ ...PADRAO, ...salvo, escala });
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

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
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
        title="Opções de acessibilidade"
        className={glass("dark", "icon", "fixed bottom-4 left-4 z-[55]")}
      >
        <Accessibility className="size-5" aria-hidden="true" />
      </button>
      {aberto ? (
        <section
          id="painel-acessibilidade"
          aria-label="Opções de acessibilidade"
          className="glass-panel-light text-navy fixed bottom-[8.5rem] left-4 z-[56] max-h-[calc(100dvh-10rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-[1.75rem] p-5"
          style={{ background: "color-mix(in oklab, var(--paper) 95%, transparent)" }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold">Acessibilidade</h2>
            <button type="button" onClick={() => setAberto(false)} aria-label="Fechar opções de acessibilidade" className={glass("frost", "sm", "size-10 px-0")}>
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="border-border mt-4 flex items-center justify-between gap-3 rounded-2xl border p-3">
            <p className="font-display text-sm font-bold">
              Tamanho do texto <span className="text-navy/70 font-medium" aria-live="polite">{config.escala}%</span>
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => escala(-10)} disabled={config.escala <= MIN} aria-label="Diminuir texto" className={glass("frost", "sm", "size-10 px-0")}>
                <Minus className="size-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => escala(10)} disabled={config.escala >= MAX} aria-label="Aumentar texto" className={glass("frost", "sm", "size-10 px-0")}>
                <Plus className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <ul className="mt-3 space-y-1">
            {opcoes.map((o) => (
              <li key={o.chave} className="flex min-h-12 items-center justify-between gap-3 px-3">
                <label htmlFor={`a11y-${o.chave}`} className="font-display text-sm font-semibold">
                  {o.rotulo}
                </label>
                <Switch
                  id={`a11y-${o.chave}`}
                  checked={config[o.chave]}
                  onCheckedChange={(v) => setConfig((c) => ({ ...c, [o.chave]: v }))}
                />
              </li>
            ))}
          </ul>

          <button type="button" onClick={() => setConfig(PADRAO)} className={glass("dark", "sm", "mt-4 w-full")}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Restaurar configurações
          </button>
        </section>
      ) : null}
    </>
  );
}
