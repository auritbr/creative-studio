import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, TriangleAlert, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { fotos } from "@/content/images";
import { linkWhatsapp, site } from "@/content/site";
import { enviarContato } from "@/lib/contact.functions";
import { assuntos, contactSchema } from "@/lib/contact.schema";
import { seo } from "@/lib/seo";
import { onConsentChange, readChoice } from "@/lib/consent";
import { BellFlare, Eyebrow, Frequencies, LyreOutline, StaffLines, Strings } from "@/components/music/Shapes";
import { Container, Reveal, glass } from "@/components/site/ui";
import { PageHero } from "@/components/site/PageHero";
import { RedesSociais } from "@/components/site/Footer";

const descricao =
  "Fale com a Lira Santa Rita de Viçosa para saber mais sobre oficinas, projetos, apresentações, ações culturais e sociais, parcerias e formas de participação nas atividades da instituição.";

export const Route = createFileRoute("/contato")({
  head: () => ({ meta: seo("Contato", descricao) }),
  component: Contato,
});

type Campos = { nome: string; email: string; telefone: string; assunto: string; mensagem: string; consentimento: boolean; site: string };
const inicial: Campos = { nome: "", email: "", telefone: "", assunto: "", mensagem: "", consentimento: false, site: "" };
type Erros = Partial<Record<keyof Campos, string>>;

const campo =
  "border-input bg-offwhite text-navy placeholder:text-navy/45 min-h-11 w-full rounded-[0.7rem] border px-3 py-2 text-base transition-colors focus-visible:border-gold focus-visible:bg-paper aria-[invalid=true]:border-destructive";

function Formulario() {
  const [v, setV] = useState<Campos>(inicial);
  const [erros, setErros] = useState<Erros>({});
  const [estado, setEstado] = useState<"parado" | "ok" | "erro">("parado");
  const enviar = useServerFn(enviarContato);
  const mutation = useMutation({
    mutationFn: enviar,
    onSuccess: (r) => {
      if (r.ok) {
        setEstado("ok");
        setV(inicial);
      } else setEstado("erro");
    },
    onError: () => setEstado("erro"),
  });

  const set = <K extends keyof Campos>(k: K, valor: Campos[K]) => {
    setV((a) => ({ ...a, [k]: valor }));
    setErros((e) => {
      const { [k]: _removido, ...resto } = e;
      return resto;
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    setEstado("parado");
    const r = contactSchema.safeParse(v);
    if (!r.success) {
      const novos: Erros = {};
      for (const issue of r.error.issues) {
        const k = issue.path[0] as keyof Campos | undefined;
        if (k && !novos[k]) novos[k] = issue.message;
      }
      setErros(novos);
      const primeiro = Object.keys(novos)[0];
      if (primeiro) document.getElementById(`contato-${primeiro}`)?.focus();
      return;
    }
    mutation.mutate({ data: r.data });
  };

  const erro = (k: keyof Campos) =>
    erros[k] ? (
      <p id={`erro-${k}`} className="text-destructive mt-1.5 text-[0.8125rem] font-medium">
        {erros[k]}
      </p>
    ) : null;
  const aria = (k: keyof Campos) => ({
    id: `contato-${k}`,
    "aria-invalid": Boolean(erros[k]),
    ...(erros[k] ? { "aria-describedby": `erro-${k}` } : {}),
  });
  const rotulo = "text-navy mb-1.5 block text-sm font-medium";

  if (estado === "ok") {
    return (
      <div role="status" className="bg-offwhite text-navy rounded-2xl px-6 py-8 text-center">
        <CheckCircle2 className="text-teal mx-auto size-9" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-bold">Mensagem enviada</h3>
        <p className="text-muted-foreground mt-2 text-[0.9375rem]">Recebemos a sua mensagem. Obrigado pelo contato com a Lira Santa Rita de Viçosa.</p>
        <button type="button" onClick={() => setEstado("parado")} className={glass("dark", "sm", "mt-5")}>
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <p className="text-muted-foreground text-[0.8125rem]">Os campos marcados com * são obrigatórios.</p>
      <div>
        <label htmlFor="contato-nome" className={rotulo}>Nome completo *</label>
        <input {...aria("nome")} type="text" autoComplete="name" required maxLength={120} value={v.nome} onChange={(e) => set("nome", e.target.value)} className={campo} />
        {erro("nome")}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contato-email" className={rotulo}>E-mail *</label>
          <input {...aria("email")} type="email" autoComplete="email" required maxLength={255} value={v.email} onChange={(e) => set("email", e.target.value)} className={campo} />
          {erro("email")}
        </div>
        <div>
          <label htmlFor="contato-telefone" className={rotulo}>Telefone</label>
          <input {...aria("telefone")} type="tel" autoComplete="tel" maxLength={30} value={v.telefone} onChange={(e) => set("telefone", e.target.value)} className={campo} />
          {erro("telefone")}
        </div>
      </div>
      <div>
        <label htmlFor="contato-assunto" className={rotulo}>Assunto *</label>
        <select {...aria("assunto")} required value={v.assunto} onChange={(e) => set("assunto", e.target.value)} className={cn(campo, "cursor-pointer")}>
          <option value="">Selecione um assunto</option>
          {assuntos.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
        {erro("assunto")}
      </div>
      <div>
        <label htmlFor="contato-mensagem" className={rotulo}>Mensagem *</label>
        <textarea {...aria("mensagem")} required rows={4} maxLength={2000} value={v.mensagem} onChange={(e) => set("mensagem", e.target.value)} className={cn(campo, "min-h-[7.5rem] resize-y")} />
        {erro("mensagem")}
      </div>
      {/* campo oculto contra envios automáticos */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contato-site">Site</label>
        <input id="contato-site" type="text" tabIndex={-1} autoComplete="off" value={v.site} onChange={(e) => set("site", e.target.value)} />
      </div>
      <div>
        <label className="text-navy/85 flex cursor-pointer items-start gap-2.5 text-[0.8125rem] leading-relaxed">
          <input
            {...aria("consentimento")}
            type="checkbox"
            checked={v.consentimento}
            onChange={(e) => set("consentimento", e.target.checked)}
            className="accent-navy mt-0.5 size-4 shrink-0 cursor-pointer"
          />
          <span>
            Autorizo o tratamento dos meus dados pela Lira Santa Rita de Viçosa para responder a esta mensagem, conforme a{" "}
            <a href="/politica-de-privacidade" target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">
              Política de Privacidade
            </a>
            . *
          </span>
        </label>
        {erro("consentimento")}
      </div>
      {estado === "erro" ? (
        <p role="alert" className="bg-destructive/10 text-destructive flex items-start gap-2.5 rounded-xl p-3 text-sm font-medium">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Não foi possível enviar a sua mensagem. Tente novamente em instantes.
        </p>
      ) : null}
      <button type="submit" disabled={mutation.isPending} className={glass("gold", "md", "px-6")}>
        {mutation.isPending ? "Enviando…" : "Enviar mensagem"}
      </button>
    </form>
  );
}

/**
 * Mapa do Google incorporado. Conteúdo de terceiros: carrega sozinho apenas para quem
 * aceitou os cookies opcionais; nos demais casos, só depois de um clique do visitante.
 */
function Mapa() {
  const [carregar, setCarregar] = useState(false);
  useEffect(() => {
    const ler = () => {
      if (readChoice("analytics") === "granted") setCarregar(true);
    };
    ler();
    return onConsentChange(ler);
  }, []);

  if (carregar) {
    return (
      <iframe
        src={site.contato.mapaEmbedUrl}
        title={`Mapa com a localização da ${site.nome}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="size-full border-0"
      />
    );
  }
  return (
    <div className="bg-navy text-paper relative isolate flex size-full flex-col items-center justify-center overflow-hidden px-6 text-center">
      <StaffLines variant="arc" className="text-paper/15 absolute inset-x-0 top-4 -z-10 h-48 w-full" />
      <MapPin className="text-gold size-6" aria-hidden="true" />
      <p className="mt-3 text-[0.9375rem] font-medium">{site.contato.enderecoLinhas.join(" · ")}</p>
      <p className="text-paper/70 mt-1.5 max-w-md text-xs">
        O mapa é um conteúdo do Google Maps, que pode usar cookies próprios ao ser exibido.
      </p>
      <button type="button" onClick={() => setCarregar(true)} className={glass("light", "sm", "mt-4")}>
        Carregar mapa
      </button>
    </div>
  );
}

type Canal = { Icon: LucideIcon; rotulo: string; linhas: string[]; href: string | null; cor: string; arte: "frequencias" | "campana" | "cordas" };

function Contato() {
  const c = site.contato;
  const wa = linkWhatsapp();
  const fone = c.telefone || c.whatsapp;
  // Somente canais configurados em src/content/site.ts aparecem (o e-mail entra quando for informado).
  const canais: Canal[] = [
    ...(fone ? [{ Icon: Phone, rotulo: "Telefone / WhatsApp", linhas: [fone], href: wa, cor: "bg-teal text-paper", arte: "frequencias" as const }] : []),
    ...(c.email ? [{ Icon: Mail, rotulo: "E-mail", linhas: [c.email], href: `mailto:${c.email}`, cor: "bg-navy text-gold", arte: "cordas" as const }] : []),
    ...(c.endereco
      ? [{ Icon: MapPin, rotulo: "Endereço", linhas: [c.enderecoLinhas[0] ?? c.endereco, c.enderecoLinhas.slice(1).join(", ")].filter(Boolean), href: c.mapaUrl || null, cor: "bg-bordeaux text-paper", arte: "campana" as const }]
      : []),
    ...(c.horario ? [{ Icon: Clock, rotulo: "Horário de funcionamento", linhas: [c.horario], href: null, cor: "bg-navy text-gold", arte: "cordas" as const }] : []),
  ];
  const temRedes = site.redes.some((r) => r.url) || wa !== null;
  const cartao =
    "border-border bg-paper relative isolate flex items-center gap-3.5 overflow-hidden rounded-[1rem] border p-4 shadow-[0_1px_3px_color-mix(in_oklab,var(--navy)_7%,transparent)]";

  return (
    <>
      <PageHero eyebrow="Fale conosco" title="Contato" description={<p>{descricao}</p>} image={fotos.instrumentos} />

      <section className="bg-paper relative isolate overflow-hidden py-16 lg:py-20">
        <LyreOutline className="text-gold/25 absolute -bottom-16 -left-14 -z-10 hidden h-80 lg:block" />
        <StaffLines variant="rise" className="text-navy/10 absolute inset-x-0 top-0 -z-10 h-40 w-full" />
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <Reveal>
            <Eyebrow className="text-gold-deep mb-5">Canais de contato</Eyebrow>
            <h2 className="text-navy text-3xl font-extrabold sm:text-4xl lg:text-5xl">Estamos por aqui</h2>
            <ul className="mt-8 space-y-3">
              {canais.map(({ Icon, rotulo, linhas, href, cor, arte }) => {
                const conteudo = (
                  <>
                    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", cor)}>
                      <Icon className="size-[1.125rem]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 pr-10">
                      <span className="text-muted-foreground block text-xs font-medium">{rotulo}</span>
                      <span className="text-navy mt-0.5 block text-[0.9375rem] leading-snug font-medium break-words">
                        {linhas.map((l) => (
                          <span key={l} className="block">{l}</span>
                        ))}
                      </span>
                    </span>
                    {arte === "frequencias" ? <Frequencies count={12} className="text-teal/35 absolute top-1/2 right-3 -z-10 h-10 -translate-y-1/2" /> : null}
                    {arte === "campana" ? <BellFlare className="text-bordeaux/30 absolute inset-y-0 right-0 -z-10 h-full -scale-x-100" /> : null}
                    {arte === "cordas" ? <Strings className="text-gold-deep/35 absolute inset-y-0 right-2 -z-10 h-full" /> : null}
                  </>
                );
                return (
                  <li key={rotulo}>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        className={cn(cartao, "hover:border-gold transition-colors")}
                      >
                        {conteudo}
                      </a>
                    ) : (
                      <div className={cartao}>{conteudo}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {temRedes ? (
              <div className="mt-8">
                <h3 className="text-navy text-base font-bold">Redes sociais</h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  Acompanhe a Lira Santa Rita de Viçosa e compartilhe nossas ações.
                </p>
                <div className="mt-4">
                  <RedesSociais quadrado whatsapp />
                </div>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={120}>
            <div className="border-border bg-paper shadow-soft rounded-[1.375rem] border p-6 sm:p-7">
              <h2 className="text-navy text-xl font-bold sm:text-2xl">Envie sua mensagem</h2>
              <Frequencies count={18} className="text-gold-deep/70 mt-3 mb-5 block h-6" />
              <Formulario />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite relative isolate overflow-hidden pt-16 pb-16 lg:pt-20" aria-labelledby="localizacao">
        <Strings className="text-navy/10 absolute -top-6 -right-10 -z-10 hidden h-72 lg:block" />
        <BellFlare className="text-teal/20 absolute bottom-0 left-0 -z-10 hidden h-56 lg:block" />
        <Container>
          <div className="mx-auto max-w-[66rem]">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow className="text-gold-deep mb-3">Onde estamos</Eyebrow>
                <h2 id="localizacao" className="text-navy text-2xl font-extrabold sm:text-3xl">Nossa localização</h2>
              </div>
              {c.mapaUrl ? (
                <a href={c.mapaUrl} target="_blank" rel="noopener noreferrer" className={glass("frost", "sm", "self-start sm:self-auto")}>
                  Abrir no Google Maps
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </Reveal>
            <div className="border-border mt-5 h-[19rem] overflow-hidden rounded-[1.125rem] border">
              <Mapa />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
