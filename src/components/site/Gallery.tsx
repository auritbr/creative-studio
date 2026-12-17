import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Foto } from "@/content/images";
import { glass } from "./ui";

/**
 * Visualizador de fotografias sobre a página atual (portal no body).
 * Não altera a URL nem a posição de rolagem; fecha com Esc ou com um clique em qualquer área livre.
 */
export function Lightbox({
  fotos,
  index,
  onClose,
  onIndex,
}: {
  fotos: Foto[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const deslizou = useRef(false);
  const total = fotos.length;
  const go = useCallback((d: number) => onIndex((index + d + total) % total), [index, total, onIndex]);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    const padding = html.style.paddingRight;
    const barra = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    html.classList.add("lightbox-open");
    if (barra > 0) html.style.paddingRight = `${barra}px`;
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = overflow;
      html.classList.remove("lightbox-open");
      html.style.paddingRight = padding;
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const els = Array.from(document.querySelectorAll<HTMLElement>("[data-lightbox] button"));
        const first = els[0];
        const last = els[els.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const foto = fotos[index];
  if (!foto) return null;
  const seta = (e: React.MouseEvent, d: number) => {
    e.stopPropagation();
    go(d);
  };

  return createPortal(
    <div
      data-lightbox=""
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de fotografias"
      className="bg-graphite/95 text-paper fixed inset-0 z-[200] flex cursor-zoom-out flex-col"
      onClick={() => {
        if (deslizou.current) {
          deslizou.current = false;
          return;
        }
        onClose();
      }}
      onTouchStart={(e) => {
        deslizou.current = false;
        touch.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        const end = e.changedTouches[0]?.clientX;
        touch.current = null;
        if (start == null || end == null || total < 2) return;
        if (Math.abs(end - start) <= 50) return;
        deslizou.current = true;
        go(end > start ? -1 : 1);
      }}
    >
      <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
        <p className="font-display text-sm font-semibold" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar visualizador" className={glass("light", "icon")}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img key={foto.src} src={foto.src} alt={foto.alt} className="max-h-full max-w-full rounded-xl object-contain" />
      </div>
      <p className="text-paper/70 px-6 py-4 text-center text-sm">{foto.alt}</p>
      {total > 1 ? (
        <>
          <button
            type="button"
            aria-label="Fotografia anterior"
            onClick={(e) => seta(e, -1)}
            className={glass("light", "icon", "absolute top-1/2 left-3 -translate-y-1/2 hover:-translate-y-1/2 sm:left-5")}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Próxima fotografia"
            onClick={(e) => seta(e, 1)}
            className={glass("light", "icon", "absolute top-1/2 right-3 -translate-y-1/2 hover:-translate-y-1/2 sm:right-5")}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </>
      ) : null}
    </div>,
    document.body,
  );
}

/** Grade de fotografias com abertura no visualizador. */
export function PhotoGrid({ fotos, className }: { fotos: Foto[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4", className)}>
        {fotos.map((f, i) => (
          <li key={`${f.src}-${i}`}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Ampliar fotografia: ${f.alt}`}
              className="group bg-offwhite block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl"
            >
              <img
                src={f.src}
                alt={f.alt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      {open !== null ? <Lightbox fotos={fotos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} /> : null}
    </>
  );
}
