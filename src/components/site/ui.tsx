import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { paginas } from "@/lib/pagination";
import { cn } from "@/lib/utils";

export type GlassVariant = "light" | "frost" | "dark" | "gold" | "bordeaux";
export type GlassSize = "xs" | "sm" | "md" | "lg" | "icon" | "page";

const variants: Record<GlassVariant, string> = {
  light: "glass-light",
  frost: "glass-frost",
  dark: "glass-dark",
  gold: "glass-gold",
  bordeaux: "glass-bordeaux",
};
const sizes: Record<GlassSize, string> = {
  xs: "min-h-[2.125rem] gap-1.5 px-3.5 py-1.5 text-[0.8125rem]",
  sm: "min-h-[2.375rem] px-4 py-2 text-sm",
  md: "min-h-[2.625rem] px-5 py-2 text-sm",
  lg: "min-h-11 px-6 py-2.5 text-sm",
  icon: "size-11 shrink-0",
  page: "size-[2.625rem] shrink-0 text-sm",
};

/** Classes do botão Liquid Glass. Use em <Link>, <a> ou <button>. */
export function glass(variant: GlassVariant = "frost", size: GlassSize = "md", extra?: string) {
  return cn("glass-btn", variants[variant], sizes[size], extra);
}

export const tons = {
  navy: "bg-navy text-paper",
  graphite: "bg-graphite text-paper",
  bordeaux: "bg-bordeaux text-paper",
  teal: "bg-teal text-paper",
  lavender: "bg-lavender text-navy",
  steel: "bg-steel text-navy",
  gold: "bg-gold text-graphite",
  offwhite: "bg-offwhite text-navy",
  paper: "bg-paper text-navy",
} as const;
export type Tom = keyof typeof tons;

export const corFundo = {
  navy: "bg-navy",
  graphite: "bg-graphite",
  bordeaux: "bg-bordeaux",
  teal: "bg-teal",
  lavender: "bg-lavender",
  steel: "bg-steel",
  gold: "bg-gold",
  offwhite: "bg-offwhite",
  paper: "bg-paper",
} as const satisfies Record<Tom, string>;

export function tomEscuro(tom: Tom) {
  return tom === "navy" || tom === "graphite" || tom === "bordeaux" || tom === "teal";
}

/** Entrada gradual dos elementos ao rolar a página. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-reveal="" className={className} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

export function ExampleBadge({ className, children = "Exemplo" }: { className?: string; children?: ReactNode }) {
  return (
    <span
      className={cn(
        "glass-panel-dark text-paper inline-flex items-center rounded-full px-3 py-1 text-[0.68rem] font-semibold tracking-[0.14em] uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}

export type Opcao = { value: string; label: string };

/** Filtros em cápsulas Liquid Glass. */
export function FilterPills({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: Opcao[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={glass(active ? "dark" : "frost", "sm")}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Paginação numérica em círculos de vidro: ‹ 1 2 … 10 › */
export function Pagination({
  page,
  total,
  onChange,
  label,
  className,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
  label: string;
  className?: string;
}) {
  if (total <= 1) return null;
  return (
    <nav aria-label={label} className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      <button
        type="button"
        aria-label="Página anterior"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={glass("frost", "page")}
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </button>
      {paginas(page, total).map((p, i) =>
        p === "…" ? (
          <span key={`r${i}`} className="text-navy/60 flex size-[2.625rem] items-center justify-center text-sm" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            aria-label={`Página ${p}`}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onChange(p)}
            className={glass(p === page ? "dark" : "frost", "page")}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Próxima página"
        disabled={page >= total}
        onClick={() => onChange(page + 1)}
        className={glass("frost", "page")}
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
    </nav>
  );
}

export function SearchField({
  value,
  onChange,
  label,
  placeholder,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  className?: string;
}) {
  return (
    <label className={cn("glass-panel-light relative flex min-h-12 items-center gap-3 rounded-full px-5", className)}>
      <Search className="text-navy/60 size-4 shrink-0" aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="text-navy placeholder:text-navy/50 w-full min-w-0 bg-transparent py-2 text-sm outline-hidden"
      />
    </label>
  );
}

export function EmptyState({ title, text, icon }: { title: string; text: string; icon?: ReactNode }) {
  return (
    <div className="border-navy/20 bg-offwhite relative overflow-hidden rounded-[2rem] border border-dashed px-6 py-14 text-center">
      {icon ? <div className="text-gold-deep mx-auto mb-5 flex justify-center">{icon}</div> : null}
      <h3 className="text-navy text-lg font-bold">{title}</h3>
      <p className="text-muted-foreground mx-auto mt-3 max-w-xl text-sm">{text}</p>
    </div>
  );
}

/** Atualiza um parâmetro de busca da URL, removendo-o quando vazio. */
export function comParametro<T extends Record<string, unknown>>(prev: T, chave: keyof T, valor: string): T {
  const next = { ...prev };
  if (valor) (next as Record<string, unknown>)[chave as string] = valor;
  else delete next[chave];
  return next;
}

export function texto(v: unknown): string | undefined {
  return typeof v === "string" && v.trim() ? v.slice(0, 120) : undefined;
}
