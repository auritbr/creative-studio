import { useState } from "react";
import { Award, BarChart3, BookOpen, ChevronDown, ClipboardList, Download, Eye, FileText, Landmark, X, type LucideIcon } from "lucide-react";
import { categoriasAcervo, documentos as todosOsDocumentos, nomeDaCategoria, type CategoriaAcervo, type Documento } from "@/content/documents";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EmptyState, glass } from "./ui";

export function DocumentViewer({ doc, onClose }: { doc: Documento | null; onClose: () => void }) {
  return (
    <Dialog open={doc !== null} onOpenChange={(o) => (o ? undefined : onClose())}>
      <DialogContent className="flex h-[88dvh] max-w-5xl flex-col gap-4 rounded-3xl p-5 sm:p-6 [&>button]:hidden">
        {doc ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <DialogTitle className="text-navy truncate text-base font-bold">{doc.nome}</DialogTitle>
                <DialogDescription className="text-sm">
                  {nomeDaCategoria(doc.categoria)} · {doc.formato}
                </DialogDescription>
              </div>
              <div className="flex shrink-0 gap-2">
                <a href={doc.url} download className={glass("dark", "sm")}>
                  <Download className="size-4" aria-hidden="true" />
                  Baixar
                </a>
                <button type="button" onClick={onClose} aria-label="Fechar documento" className={glass("frost", "sm")}>
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="bg-offwhite min-h-0 flex-1 overflow-auto rounded-2xl">
              {doc.formato === "PDF" ? (
                <iframe src={doc.url} title={doc.nome} className="size-full" />
              ) : doc.formato === "JPG" || doc.formato === "PNG" ? (
                <img src={doc.url} alt={doc.nome} className="mx-auto h-auto max-w-full" />
              ) : (
                <p className="text-muted-foreground p-10 text-center text-sm">
                  Este formato não pode ser exibido no navegador. Use o botão “Baixar” para abrir o arquivo.
                </p>
              )}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function DocumentList({
  documentos,
  emptyTitle = "Nenhum documento encontrado",
  emptyText = "Os documentos oficiais serão publicados aqui assim que estiverem disponíveis.",
}: {
  documentos: Documento[];
  emptyTitle?: string;
  emptyText?: string;
}) {
  const [aberto, setAberto] = useState<Documento | null>(null);
  if (documentos.length === 0) {
    return <EmptyState title={emptyTitle} text={emptyText} icon={<FileText className="size-10" aria-hidden="true" />} />;
  }
  return (
    <>
      <ul className="grid gap-4 lg:grid-cols-2">
        {documentos.map((d) => (
          <li
            key={d.id}
            className="border-border bg-card shadow-soft relative flex flex-col gap-5 overflow-hidden rounded-[1.75rem_1.75rem_1.75rem_0.5rem] border p-6 sm:flex-row sm:items-center"
          >
            <div className="bg-navy text-gold font-display flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl text-xs font-bold">
              <FileText className="mb-1 size-5" aria-hidden="true" />
              {d.formato}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-bordeaux text-xs font-semibold tracking-[0.12em] uppercase">
                {nomeDaCategoria(d.categoria)}
                {d.data || d.ano ? <span className="text-muted-foreground"> · {d.data ?? d.ano}</span> : null}
              </p>
              <h3 className="text-navy mt-1 text-base font-semibold">{d.nome}</h3>
              {d.descricao ? <p className="text-muted-foreground mt-1 text-sm">{d.descricao}</p> : null}
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => setAberto(d)} className={glass("frost", "sm")}>
                <Eye className="size-4" aria-hidden="true" />
                Visualizar<span className="sr-only">: {d.nome}</span>
              </button>
              <a href={d.url} download className={glass("dark", "sm")}>
                <Download className="size-4" aria-hidden="true" />
                Baixar<span className="sr-only">: {d.nome}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
      <DocumentViewer doc={aberto} onClose={() => setAberto(null)} />
    </>
  );
}

const iconesDeCategoria: Record<CategoriaAcervo, LucideIcon> = {
  institucionais: Landmark,
  certificados: Award,
  portfolios: BookOpen,
  projetos: ClipboardList,
  relatorios: BarChart3,
};

/** Acervo da página Transparência: uma categoria por card expansível, com os arquivos em linhas. */
export function Acervo() {
  const [abertas, setAbertas] = useState<CategoriaAcervo[]>(() => (categoriasAcervo[0] ? [categoriasAcervo[0].id] : []));
  const alternar = (id: CategoriaAcervo) =>
    setAbertas((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  return (
    <ul className="mx-auto w-full max-w-[58rem] space-y-3.5">
      {categoriasAcervo.map((c) => {
        const docs = todosOsDocumentos.filter((d) => d.categoria === c.id);
        const aberta = abertas.includes(c.id);
        const Icone = iconesDeCategoria[c.id];
        return (
          <li key={c.id} className="border-border bg-card overflow-hidden rounded-[1.125rem] border shadow-[0_1px_2px_color-mix(in_oklab,var(--navy)_6%,transparent)]">
            <h3>
              <button
                type="button"
                aria-expanded={aberta}
                aria-controls={`acervo-${c.id}`}
                onClick={() => alternar(c.id)}
                className="hover:bg-offwhite/70 flex min-h-16 w-full cursor-pointer items-center gap-3.5 px-5 py-3.5 text-left transition-colors sm:px-6"
              >
                <span className="bg-navy text-gold flex size-9 shrink-0 items-center justify-center rounded-[0.625rem]">
                  <Icone className="size-[1.125rem]" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
                  <span className="text-navy font-display text-base leading-snug font-semibold">{c.nome}</span>
                  <span className="text-muted-foreground text-[0.8125rem] font-normal">
                    ({docs.length === 1 ? "1 documento" : `${docs.length} documentos`})
                  </span>
                </span>
                <ChevronDown
                  className={cn("text-navy/60 size-[1.125rem] shrink-0 transition-transform duration-300", aberta && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {aberta ? (
              <div id={`acervo-${c.id}`} className="border-border border-t px-5 sm:px-6">
                {docs.length === 0 ? (
                  <p className="text-muted-foreground py-4 text-sm">Nenhum documento publicado nesta categoria.</p>
                ) : (
                  <ul className="divide-border divide-y">
                    {docs.map((d) => (
                      <li key={d.id} className="flex flex-col gap-2.5 py-3 sm:flex-row sm:items-center sm:gap-5">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <span className="bg-offwhite text-navy flex size-9 shrink-0 items-center justify-center rounded-[0.625rem]">
                            <FileText className="size-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-navy text-[0.9375rem] leading-snug font-medium">{d.nome}</p>
                            <p className="text-muted-foreground mt-1 text-xs">
                              Arquivo {d.formato}
                              {d.tamanho ? ` · ${d.tamanho}` : ""}
                              {d.exemplo ? " · Exemplo" : ""}
                            </p>
                          </div>
                        </div>
                        {d.url ? (
                          <a href={d.url} download className={glass("dark", "xs", "self-start sm:self-auto")}>
                            <Download className="size-3.5" aria-hidden="true" />
                            Baixar Documento<span className="sr-only">: {d.nome}</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            title="Registro de exemplo: o arquivo ainda não está disponível"
                            className={glass("frost", "xs", "self-start sm:self-auto")}
                          >
                            <Download className="size-3.5" aria-hidden="true" />
                            Baixar Documento<span className="sr-only">: {d.nome} (arquivo ainda não disponível)</span>
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
