import { cn } from "@/lib/utils";

/** Máscaras em formato de instrumentos, usadas com style={{ clipPath: "url(#clip-...)" }}. */
export function ShapeDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="clip-violino" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.78,0 0.92,0.1 0.92,0.24 C0.92,0.34 0.8,0.38 0.8,0.46 C0.8,0.54 1,0.58 1,0.76 C1,0.92 0.8,1 0.5,1 C0.2,1 0,0.92 0,0.76 C0,0.58 0.2,0.54 0.2,0.46 C0.2,0.38 0.08,0.34 0.08,0.24 C0.08,0.1 0.22,0 0.5,0 Z" />
        </clipPath>
        <clipPath id="clip-lira" clipPathUnits="objectBoundingBox">
          <path d="M0.02,0.13 C0.02,0.03 0.2,0 0.27,0.08 C0.33,0.15 0.4,0.19 0.5,0.19 C0.6,0.19 0.67,0.15 0.73,0.08 C0.8,0 0.98,0.03 0.98,0.13 C1,0.5 0.95,1 0.5,1 C0.05,1 0,0.5 0.02,0.13 Z" />
        </clipPath>
        <clipPath id="clip-campana" clipPathUnits="objectBoundingBox">
          <path d="M0.3,0 L0.7,0 C0.7,0.42 0.78,0.7 1,0.85 C1,0.95 0.8,1 0.5,1 C0.2,1 0,0.95 0,0.85 C0.22,0.7 0.3,0.42 0.3,0 Z" />
        </clipPath>
        {/* Abertura de um instrumento de sopro: tubo largo que se abre em campânula. */}
        <clipPath id="clip-sopro" clipPathUnits="objectBoundingBox">
          <path d="M0.24,0.07 C0.24,0.02 0.36,0 0.5,0 C0.64,0 0.76,0.02 0.76,0.07 C0.76,0.4 0.8,0.62 1,0.79 C1,0.92 0.8,1 0.5,1 C0.2,1 0,0.92 0,0.79 C0.2,0.62 0.24,0.4 0.24,0.07 Z" />
        </clipPath>
        {/* Tambor: aro superior, corpo levemente abaulado e aro inferior. */}
        <clipPath id="clip-tambor" clipPathUnits="objectBoundingBox">
          <path d="M0,0.16 C0,0.05 0.22,0 0.5,0 C0.78,0 1,0.05 1,0.16 C0.96,0.4 0.96,0.6 1,0.84 C1,0.95 0.78,1 0.5,1 C0.22,1 0,0.95 0,0.84 C0.04,0.6 0.04,0.4 0,0.16 Z" />
        </clipPath>
        {/* Harpa: coluna reta, braço superior ondulado e caixa de ressonância inclinada. */}
        <clipPath id="clip-harpa" clipPathUnits="objectBoundingBox">
          <path d="M0.1,0.04 C0.1,0.01 0.2,0 0.26,0.03 C0.44,0.12 0.52,0.02 0.7,0.02 C0.9,0.02 1,0.12 1,0.26 C1,0.56 0.72,0.84 0.38,0.98 C0.24,1.02 0.1,1 0.1,0.93 Z" />
        </clipPath>
        <clipPath id="clip-sax" clipPathUnits="objectBoundingBox">
          <path d="M0.36,0 C0.6,0 0.74,0.08 0.74,0.22 L0.74,0.5 C0.86,0.44 1,0.52 1,0.68 C1,0.88 0.8,1 0.5,1 C0.18,1 0,0.84 0,0.6 L0,0.25 C0,0.08 0.12,0 0.36,0 Z" />
        </clipPath>
        <clipPath id="clip-onda" clipPathUnits="objectBoundingBox">
          <path d="M0,0.08 C0.16,0 0.3,0.14 0.5,0.07 C0.7,0 0.84,0.12 1,0.05 L1,0.93 C0.84,1 0.7,0.88 0.5,0.94 C0.3,1 0.16,0.9 0,0.96 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Cinco linhas curvas inspiradas em um pentagrama. Herdam a cor do texto. */
export function StaffLines({
  className,
  flow = false,
  variant = "wave",
}: {
  className?: string;
  flow?: boolean;
  variant?: "wave" | "arc" | "rise";
}) {
  const paths: Record<string, (y: number) => string> = {
    wave: (y) => `M0,${y} C300,${y - 46} 620,${y + 52} 900,${y + 4} S1140,${y - 30} 1200,${y - 12}`,
    arc: (y) => `M0,${y + 60} Q600,${y - 90} 1200,${y + 60}`,
    rise: (y) => `M0,${y + 70} C360,${y + 60} 760,${y - 10} 1200,${y - 80}`,
  };
  const make = paths[variant] ?? paths["wave"]!;
  return (
    <svg
      viewBox="0 0 1200 240"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none", flow && "staff-flow", className)}
    >
      {[60, 84, 108, 132, 156].map((y) => (
        <path key={y} d={make(y)} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/** Transição entre seções em forma de onda sonora. A cor de preenchimento vem do texto. */
export function SoundWave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none block h-12 w-full sm:h-16 lg:h-20", flip && "rotate-180", className)}
    >
      <path
        fill="currentColor"
        d="M0,52 C90,20 150,84 240,50 C320,20 370,70 450,48 C540,22 600,82 700,46 C790,14 850,78 950,50 C1040,26 1100,72 1190,46 C1280,20 1360,62 1440,40 L1440,90 L0,90 Z"
      />
    </svg>
  );
}

/** Barras verticais que lembram a visualização de ondas sonoras. */
export function SoundBars({ className, count = 28 }: { className?: string; count?: number }) {
  return (
    <div className={cn("flex items-center gap-[5px]", className)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const h = 18 + Math.abs(Math.sin(i * 0.9) * 62) + (i % 3) * 6;
        return <span key={i} className="w-[3px] rounded-full bg-current" style={{ height: `${h}%` }} />;
      })}
    </div>
  );
}

/** Círculos dispostos em semicírculo, como os músicos de uma orquestra. */
export function OrchestraDots({ className }: { className?: string }) {
  const rows = [
    { r: 38, n: 5 },
    { r: 62, n: 8 },
    { r: 86, n: 11 },
  ];
  return (
    <svg viewBox="0 0 200 110" aria-hidden="true" focusable="false" className={cn("pointer-events-none", className)}>
      {rows.flatMap(({ r, n }) =>
        Array.from({ length: n }, (_, i) => {
          const a = Math.PI - (Math.PI * (i + 0.5)) / n;
          return (
            <circle
              key={`${r}-${i}`}
              cx={(100 + r * Math.cos(a)).toFixed(2)}
              cy={(104 - r * Math.sin(a)).toFixed(2)}
              r={r === 38 ? 4.2 : 3.4}
              fill="currentColor"
              opacity={r === 86 ? 0.55 : r === 62 ? 0.8 : 1}
            />
          );
        }),
      )}
      <circle cx="100" cy="104" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Arcos concêntricos: campânulas, aros de percussão, ondas que se propagam. */
export function Rings({ className, count = 4 }: { className?: string; count?: number }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={cn("pointer-events-none", className)}>
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx="100"
          cy="100"
          r={96 - i * (72 / count)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity={1 - i * 0.15}
        />
      ))}
    </svg>
  );
}

/** Símbolo da Lira. */
export function LyreMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 58" fill="none" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M15 5c-5 0-7 4-4.5 8C14 19 12 30 12 38a12 12 0 0 0 24 0c0-8-2-19 1.5-25C40 9 38 5 33 5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M11.5 17h25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M19 17v24M24 17v27M29 17v24" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M17 55h14M24 50v5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-display flex items-center gap-3 text-xs font-bold tracking-[0.22em] uppercase",
        className,
      )}
    >
      <span className="relative inline-block h-px w-10 bg-current" aria-hidden="true">
        <span className="absolute -top-[3px] right-0 size-[7px] rounded-full bg-current" />
      </span>
      {children}
    </p>
  );
}

// ------------------------------------------------------------------
// Desenhos de linha usados nos CTAs e na página de contato. Todos herdam
// a cor do texto e são apenas decorativos.
// ------------------------------------------------------------------
type LineArtProps = { className?: string };
const traco = { fill: "none", stroke: "currentColor", strokeWidth: 1, vectorEffect: "non-scaling-stroke" } as const;
const lineArt = (className?: string) => ({
  "aria-hidden": true,
  focusable: false,
  className: cn("pointer-events-none w-auto", className),
} as const);

/** Contorno de uma lira: dois braços curvos, travessa e cordas. */
export function LyreOutline({ className }: LineArtProps) {
  return (
    <svg viewBox="0 0 200 240" {...lineArt(className)}>
      <path {...traco} d="M62,18 C18,26 14,92 38,134 C54,164 72,190 100,200 C128,190 146,164 162,134 C186,92 182,26 138,18" />
      <path {...traco} opacity="0.55" d="M72,36 C42,46 40,94 58,128 C70,152 84,170 100,178 C116,170 130,152 142,128 C160,94 158,46 128,36" />
      <path {...traco} d="M38,62 H162" />
      {[76, 88, 100, 112, 124].map((x) => (
        <path key={x} {...traco} opacity="0.8" d={`M${x},62 V${176 - Math.abs(x - 100) * 0.8}`} />
      ))}
      <path {...traco} d="M100,200 V226 M74,226 H126" />
    </svg>
  );
}

/** Traçado da batuta de um maestro: curvas ascendentes em sequência. */
export function BatonSweep({ className }: LineArtProps) {
  const d = "M10,225 C70,150 110,40 165,62 C212,82 150,168 208,172 C268,176 248,56 318,42 C356,35 382,62 392,14";
  return (
    <svg viewBox="0 0 400 250" {...lineArt(className)}>
      {[0, 1, 2].map((k) => (
        <path key={k} {...traco} d={d} transform={`translate(0 ${k * 12})`} opacity={1 - k * 0.3} />
      ))}
      <path {...traco} d="M238,236 L384,160" />
      <circle cx="234" cy="238" r="4" fill="currentColor" />
    </svg>
  );
}

/** Campânula de um instrumento de sopro vista de lado, abrindo para a esquerda. */
export function BellFlare({ className }: LineArtProps) {
  return (
    <svg viewBox="0 0 240 240" {...lineArt(className)} style={{ maskImage: "linear-gradient(to left, transparent, black 45%)" }}>
      {[0, 1, 2, 3].map((k) => {
        const s = 8 + k * 13;
        const e = 54 + k * 22;
        return (
          <g key={k} opacity={1 - k * 0.2}>
            <path {...traco} d={`M240,${120 - s} C150,${120 - s} 70,${112 - s} 0,${120 - e}`} />
            <path {...traco} d={`M240,${120 + s} C150,${120 + s} 70,${128 + s} 0,${120 + e}`} />
          </g>
        );
      })}
    </svg>
  );
}

const espiral = (folga: number) =>
  Array.from({ length: 121 }, (_, i) => {
    const a = (i / 120) * 5 * Math.PI;
    const r = 14 + folga + 4.6 * a;
    return `${i ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

/** Tubulação enrolada de uma trompa. */
export function HornCoil({ className }: LineArtProps) {
  return (
    <svg viewBox="0 0 200 200" {...lineArt(className)}>
      <path {...traco} d={espiral(0)} />
      <path {...traco} opacity="0.55" d={espiral(7)} />
    </svg>
  );
}

/** Cordas tensionadas que convergem para o cavalete. */
export function Strings({ className }: LineArtProps) {
  return (
    <svg viewBox="0 0 200 240" {...lineArt(className)}>
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} {...traco} d={`M${20 + i * 20},0 L${68 + i * 8},240`} opacity={0.5 + (i % 3) * 0.25} />
      ))}
      <path {...traco} d="M8,44 Q100,22 192,44" />
    </svg>
  );
}

/** Linhas verticais de alturas diferentes: frequências de um som. */
export function Frequencies({ className, count = 26 }: LineArtProps & { count?: number }) {
  return (
    <svg viewBox={`0 0 ${count * 10} 100`} {...lineArt(className)}>
      {Array.from({ length: count }, (_, i) => {
        const h = 14 + Math.abs(Math.sin(i * 0.72) * 58) + (i % 4) * 5;
        return <path key={i} {...traco} strokeLinecap="round" d={`M${5 + i * 10},${(50 - h / 2).toFixed(1)} V${(50 + h / 2).toFixed(1)}`} />;
      })}
    </svg>
  );
}
