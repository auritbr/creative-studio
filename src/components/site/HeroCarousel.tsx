import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  intervaloSlides,
  slidesIniciais,
  type BotaoSlide,
  type SlideInicial,
} from "@/content/home";
import {
  BatonSweep,
  Frequencies,
  LyreOutline,
  SoundWave,
  StaffLines,
} from "@/components/music/Shapes";
import { cn } from "@/lib/utils";
import { Container, glass } from "./ui";

const tomVar = {
  navy: "var(--navy-deep)",
  bordeaux: "var(--bordeaux)",
  teal: "var(--teal)",
} as const;

function sobreposicao(tom: SlideInicial["tom"]) {
  const base = (p: number) => `color-mix(in oklab, var(--navy-deep) ${p}%, transparent)`;
  const fim = `color-mix(in oklab, ${tomVar[tom]} ${tom === "navy" ? 30 : 42}%, transparent)`;
  return `linear-gradient(96deg, ${base(96)} 0%, ${base(84)} 38%, ${base(48)} 68%, ${fim} 100%), linear-gradient(0deg, ${base(82)}, transparent 46%)`;
}

/** Composição de linhas de cada slide, sempre nas extremidades da fotografia. */
function Arte({ arte }: { arte: SlideInicial["arte"] }) {
  if (arte === "lira")
    return (
      <>
        <StaffLines flow className="text-gold/40 absolute inset-x-0 bottom-[5%] h-56 w-full" />
        <LyreOutline className="text-paper/25 absolute top-[19%] right-[6%] hidden h-[44%] md:block" />
      </>
    );
  if (arte === "regencia")
    return (
      <>
        <StaffLines
          variant="arc"
          className="text-paper/20 absolute inset-x-0 top-[9%] h-48 w-full"
        />
        <BatonSweep className="text-gold/45 absolute right-[3%] bottom-[13%] hidden h-[38%] md:block" />
      </>
    );
  return (
    <>
      <StaffLines
        flow
        variant="rise"
        className="text-gold/35 absolute inset-x-0 bottom-[3%] h-64 w-full"
      />
      <Frequencies
        count={22}
        className="text-paper/35 absolute top-[17%] right-[5%] hidden h-24 md:block"
      />
    </>
  );
}

function BotaoSlideLink({
  botao,
  className,
  seta,
}: {
  botao: BotaoSlide;
  className: string;
  seta?: boolean;
}) {
  const conteudo = (
    <>
      {botao.rotulo}
      {seta ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
    </>
  );
  if ("href" in botao) {
    return (
      <a href={botao.href} target="_blank" rel="noopener noreferrer" className={className}>
        {conteudo}
      </a>
    );
  }
  return "projeto" in botao ? (
    <Link to="/projetos/$slug" params={{ slug: botao.projeto }} className={className}>
      {conteudo}
    </Link>
  ) : (
    <Link to={botao.to} className={className}>
      {conteudo}
    </Link>
  );
}

/** Hero da página inicial: carrossel de fotografias com reprodução automática, setas, indicadores, teclado e gestos. */
export function HeroCarousel({ slides = slidesIniciais }: { slides?: SlideInicial[] }) {
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false);
  const toque = useRef<{ x: number; y: number } | null>(null);

  // Decidido após a montagem: o servidor não conhece a preferência de movimento do visitante.
  useEffect(() => {
    const reduzido =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y-motion");
    setPlaying(!reduzido);
  }, []);

  useEffect(() => {
    if (!playing || hover || foco || total < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % total), intervaloSlides);
    return () => window.clearTimeout(id);
  }, [playing, hover, foco, index, total]);

  const ir = (passo: number) => setIndex((i) => (i + passo + total) % total);

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      ir(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      ir(1);
    }
  }

  function onFocus(e: FocusEvent<HTMLElement>) {
    // Só o foco de teclado pausa a troca: um clique com o mouse já está coberto pelo hover.
    if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) setFoco(true);
  }
  function onBlur(e: FocusEvent<HTMLElement>) {
    if (!e.currentTarget.contains(e.relatedTarget)) setFoco(false);
  }

  function onTouchStart(e: TouchEvent<HTMLElement>) {
    const t = e.touches[0];
    toque.current = t ? { x: t.clientX, y: t.clientY } : null;
  }
  function onTouchEnd(e: TouchEvent<HTMLElement>) {
    const inicio = toque.current;
    const t = e.changedTouches[0];
    toque.current = null;
    if (!inicio || !t) return;
    const dx = t.clientX - inicio.x;
    const dy = t.clientY - inicio.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) ir(dx < 0 ? 1 : -1);
  }

  const seta = "absolute top-1/2 z-20 hidden -translate-y-1/2 lg:inline-flex";
  const setaMovel = glass("light", "icon", "!size-9 lg:hidden");

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques da Lira Santa Rita de Viçosa"
      className="bg-navy-deep text-paper relative isolate overflow-hidden"
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Todos os slides ocupam a mesma célula: a altura é a do slide mais alto e não muda na troca. */}
      <div
        aria-live={playing ? "off" : "polite"}
        className="grid min-h-[clamp(34rem,82svh,46.25rem)]"
      >
        {slides.map((s, i) => {
          const ativo = i === index;
          const Titulo = i === 0 ? "h1" : "h2";
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}: ${s.selo}`}
              aria-hidden={!ativo}
              inert={!ativo}
              data-ativo={ativo}
              className={cn(
                "relative col-start-1 row-start-1 flex transition-opacity duration-1000 ease-out",
                ativo ? "z-[1] opacity-100" : "opacity-0",
              )}
            >
              <img
                src={s.foto.src}
                alt=""
                width={1600}
                height={900}
                fetchPriority={i === 0 ? "high" : "low"}
                decoding="async"
                className="absolute inset-0 size-full object-cover"
                style={{ objectPosition: s.posicao ?? "50% 50%" }}
              />
              <div className="absolute inset-0" style={{ background: sobreposicao(s.tom) }} />
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <Arte arte={s.arte} />
              </div>

              {/* Topo reservado ao cabeçalho; base reservada aos indicadores e à onda. */}
              <Container className="relative flex items-center pt-28 pb-[8.5rem] sm:pb-[9.5rem] lg:pt-32 lg:pb-[10.5rem]">
                <div
                  className={cn(
                    "max-w-[45rem] transition-[opacity,transform] duration-700 ease-out lg:pl-12 2xl:pl-0",
                    ativo ? "translate-y-0 opacity-100 delay-200" : "translate-y-3 opacity-0",
                  )}
                >
                  <p className="border-paper/25 bg-paper/10 font-display inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold tracking-[0.16em] uppercase backdrop-blur-md">
                    <span className="bg-gold size-1.5 rounded-full" aria-hidden="true" />
                    {s.selo}
                  </p>
                  <Titulo
                    className={cn(
                      "mt-3.5 font-extrabold text-balance",
                      s.tituloLongo
                        ? "text-[length:clamp(1.625rem,min(3.8vw,5.4svh),2.875rem)] leading-[1.15]"
                        : "text-[length:clamp(1.875rem,min(4.6vw,6.4svh),3.5rem)] leading-[1.12]",
                    )}
                  >
                    {s.titulo}
                  </Titulo>
                  <span className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                    <span className="bg-gold h-[3px] w-14 rounded-full" />
                    <span className="bg-gold/70 h-[3px] w-4 rounded-full" />
                    <span className="bg-gold/45 size-[3px] rounded-full" />
                  </span>
                  <p className="text-paper/90 mt-4 max-w-[37.5rem] text-base leading-[1.6] sm:text-lg [@media(max-height:760px)]:text-base">
                    {s.descricao}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <BotaoSlideLink botao={s.botoes[0]} className={glass("gold", "lg")} seta />
                    <BotaoSlideLink botao={s.botoes[1]} className={glass("light", "lg")} />
                  </div>
                </div>
              </Container>
            </div>
          );
        })}
      </div>

      {/* Setas laterais */}
      <button
        type="button"
        onClick={() => ir(-1)}
        aria-label="Slide anterior"
        className={cn(glass("light", "icon", "!size-10"), seta, "left-5")}
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => ir(1)}
        aria-label="Próximo slide"
        className={cn(glass("light", "icon", "!size-10"), seta, "right-5")}
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>

      {/* Indicadores e controle de reprodução */}
      <div className="absolute bottom-[4rem] left-1/2 z-20 flex -translate-x-1/2 items-center justify-center gap-1 sm:bottom-[5rem] lg:bottom-[6rem]">
        <button
          type="button"
          onClick={() => ir(-1)}
          aria-label="Slide anterior"
          className={cn(setaMovel, "mr-2")}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ir para o slide ${i + 1}: ${s.selo}`}
            aria-current={i === index ? "true" : undefined}
            className="group flex h-8 items-center px-1"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-all duration-500",
                i === index ? "bg-gold w-7" : "bg-paper/50 group-hover:bg-paper/85 w-2",
              )}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={
            playing ? "Pausar a troca automática de slides" : "Retomar a troca automática de slides"
          }
          className="border-paper/30 text-paper/85 hover:border-paper/60 hover:text-paper ml-2 flex size-8 items-center justify-center rounded-full border transition-colors"
        >
          {playing ? (
            <Pause className="size-3" aria-hidden="true" />
          ) : (
            <Play className="size-3" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={() => ir(1)}
          aria-label="Próximo slide"
          className={cn(setaMovel, "ml-2")}
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <SoundWave className="text-paper absolute inset-x-0 -bottom-px z-10" />
    </section>
  );
}
