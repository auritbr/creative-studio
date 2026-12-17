import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Foto } from "@/content/images";
import { glass } from "./ui";

/** Visualizador de fotografias: teclado, gesto de deslizar, contador e fechamento. */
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
  const total = fotos.length;
  const go = useCallback((d: number) => onIndex((index + d + total) % total), [index, total, onIndex]);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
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

  return (
    <div
      data-lightbox=""
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de fotografias"
      className="bg-graphite/95 text-paper fixed inset-0 z-[80] flex flex-col backdrop-blur-md"
      onTouchStart={(e) => {
        touch.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        const end = e.changedTouches[0]?.clientX;
        touch.current = null;
        if (start == null || end == null) return;
        if (end - start > 50) go(-1);
        else if (start - end > 50) go(1);
      }}
    >
      <div className="flex items-center justify-between gap-4 p-4 sm:p-6">
        <p className="font-display text-sm font-semibold" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar visualizador" className={glass("light", "icon")}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20" onClick={onClose}>
        <img
          key={foto.src}
          src={foto.src}
          alt={foto.alt}
          className="animate-page-in max-h-full max-w-full rounded-2xl object-contain"
          onClick={(e) => e.stopPropagation()}
        />
        {total > 1 ? (
          <>
            <button
              type="button"
              aria-label="Fotografia anterior"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className={glass("light", "icon", "absolute top-1/2 left-3 -translate-y-1/2 sm:left-6")}
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Próxima fotografia"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className={glass("light", "icon", "absolute top-1/2 right-3 -translate-y-1/2 sm:right-6")}
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
      <p className="text-paper/75 px-6 pb-6 text-center text-sm">{foto.alt}</p>
    </div>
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
