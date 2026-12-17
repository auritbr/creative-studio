import { useState } from "react";
import { Download, Eye, FileText, X } from "lucide-react";
import type { Documento } from "@/content/documents";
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
                <DialogTitle className="text-navy truncate text-lg font-extrabold">{doc.nome}</DialogTitle>
                <DialogDescription className="text-sm">
                  {doc.categoria} · {doc.formato}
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
                {d.categoria}
                {d.data || d.ano ? <span className="text-muted-foreground"> · {d.data ?? d.ano}</span> : null}
              </p>
              <h3 className="text-navy mt-1 text-lg font-extrabold">{d.nome}</h3>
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
