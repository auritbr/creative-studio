import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Clock, Mail, MapPin, Phone, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { fotos, instrumentos } from "@/content/images";
import { linkWhatsapp, site, vazio } from "@/content/site";
import { enviarContato } from "@/lib/contact.functions";
import { assuntos, contactSchema } from "@/lib/contact.schema";
import { seo } from "@/lib/seo";
import { Eyebrow, Rings, SoundBars, StaffLines } from "@/components/music/Shapes";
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
  "border-input bg-paper text-navy placeholder:text-navy/45 min-h-12 w-full rounded-2xl border px-4 py-3 text-base transition-colors focus-visible:border-gold aria-[invalid=true]:border-destructive";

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
      <p id={`erro-${k}`} className="text-destructive mt-2 text-sm font-medium">
        {erros[k]}
      </p>
    ) : null;
  const aria = (k: keyof Campos) => ({
    id: `contato-${k}`,
    "aria-invalid": Boolean(erros[k]),
    ...(erros[k] ? { "aria-describedby": `erro-${k}` } : {}),
  });
  const rotulo = "text-navy font-display mb-2 block text-sm font-bold";

  if (estado === "ok") {
    return (
      <div role="status" className="bg-offwhite text-navy rounded-[2rem] p-10 text-center">
        <CheckCircle2 className="text-teal mx-auto size-12" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-extrabold">Mensagem enviada</h3>
        <p className="text-muted-foreground mt-3">Recebemos a sua mensagem. Obrigado pelo contato com a Lira Santa Rita de Viçosa.</p>
        <button type="button" onClick={() => setEstado("parado")} className={glass("dark", "md", "mt-7")}>
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <p className="text-muted-foreground text-sm">Os campos marcados com * são obrigatórios.</p>
      <div>
        <label htmlFor="contato-nome" className={rotulo}>Nome completo *</label>
        <input {...aria("nome")} type="text" autoComplete="name" required maxLength={120} value={v.nome} onChange={(e) => set("nome", e.target.value)} className={campo} />
        {erro("nome")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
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
        <textarea {...aria("mensagem")} required rows={6} maxLength={2000} value={v.mensagem} onChange={(e) => set("mensagem", e.target.value)} className={cn(campo, "resize-y")} />
        {erro("mensagem")}
      </div>
      {/* campo oculto contra envios automáticos */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contato-site">Site</label>
        <input id="contato-site" type="text" tabIndex={-1} autoComplete="off" value={v.site} onChange={(e) => set("site", e.target.value)} />
      </div>
      <div>
        <label className="text-navy flex cursor-pointer items-start gap-3 text-sm">
          <input
            {...aria("consentimento")}
            type="checkbox"
            checked={v.consentimento}
            onChange={(e) => set("consentimento", e.target.checked)}
            className="accent-navy mt-0.5 size-5 shrink-0 cursor-pointer"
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
        <p role="alert" className="bg-destructive/10 text-destructive flex items-start gap-3 rounded-2xl p-4 text-sm font-medium">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Não foi possível enviar a sua mensagem. Tente novamente em instantes.
        </p>
      ) : null}
      <button type="submit" disabled={mutation.isPending} className={glass("dark", "lg", "w-full sm:w-auto")}>
        {mutation.isPending ? "Enviando…" : "Enviar mensagem"}
      </button>
    </form>
  );
}

function Contato() {
  const c = site.contato;
  const wa = linkWhatsapp();
  const itens = [
    { Icon: Phone, rotulo: "WhatsApp", valor: c.whatsapp, href: wa },
    { Icon: Phone, rotulo: "Telefone", valor: c.telefone, href: c.telefone ? `tel:${c.telefone.replace(/[^\d+]/g, "")}` : null },
    { Icon: Mail, rotulo: "E-mail", valor: c.email, href: c.email ? `mailto:${c.email}` : null },
    { Icon: MapPin, rotulo: "Endereço", valor: c.endereco, href: null },
    { Icon: Clock, rotulo: "Horário de funcionamento", valor: c.horario, href: null },
  ];

  return (
    <>
      <PageHero eyebrow="Fale conosco" title="Contato" description={<p>{descricao}</p>} image={fotos.instrumentos} />

      <section className="bg-paper relative overflow-hidden py-24 lg:py-32">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Informações de contato</Eyebrow>
            <h2 className="text-navy text-4xl font-extrabold sm:text-5xl">Estamos à disposição</h2>
            <ul className="mt-10 space-y-5">
              {itens.map(({ Icon, rotulo, valor, href }) => (
                <li key={rotulo} className="flex items-start gap-4">
                  <span className="bg-navy text-gold flex size-12 shrink-0 items-center justify-center rounded-full">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-bordeaux text-xs font-bold tracking-[0.16em] uppercase">{rotulo}</p>
                    {valor ? (
                      href ? (
                        <a href={href} className="text-navy font-display mt-1 block font-bold break-words underline-offset-4 hover:underline">{valor}</a>
                      ) : (
                        <p className="text-navy font-display mt-1 font-bold">{valor}</p>
                      )
                    ) : (
                      <p className="text-muted-foreground mt-1">{vazio}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="bg-navy text-paper mt-10 rounded-[2rem_2rem_2rem_0.5rem] p-7">
              <p className="text-gold text-xs font-bold tracking-[0.16em] uppercase">Redes sociais</p>
              <div className="mt-4">
                <RedesSociais className="text-paper/75 text-sm" />
              </div>
            </div>

            {/* composição artística */}
            <div className="relative mx-auto mt-14 hidden aspect-[5/4] w-full max-w-md lg:block" aria-hidden="true">
              <Rings className="text-teal/50 absolute inset-0 size-full" count={5} />
              <div className="bg-lavender absolute inset-[24%] rounded-[45%_55%_60%_40%/50%_45%_55%_50%]" />
              <img src={instrumentos.trombone.src} alt="" loading="lazy" decoding="async" className="animate-drift absolute inset-[4%] size-[92%] object-contain drop-shadow-2xl" />
              <SoundBars className="text-bordeaux absolute bottom-0 left-0 h-12" count={16} />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border-border shadow-soft relative rounded-[2.5rem_2.5rem_0.75rem_2.5rem] border p-7 sm:p-10">
              <h2 className="text-navy text-3xl font-extrabold">Envie uma mensagem</h2>
              <StaffLines className="text-navy/20 my-4 h-10 w-full" />
              <Formulario />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite pb-24 lg:pb-32" aria-labelledby="localizacao">
        <Container className="pt-24">
          <Reveal>
            <Eyebrow className="text-gold-deep mb-6">Localização</Eyebrow>
            <h2 id="localizacao" className="text-navy text-3xl font-extrabold sm:text-4xl">Onde estamos</h2>
          </Reveal>
          <div className="mt-10 overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_0.75rem]">
            {c.mapaEmbedUrl ? (
              <iframe src={c.mapaEmbedUrl} title={`Mapa com a localização da ${site.nome}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full border-0" />
            ) : (
              <div className="bg-navy text-paper relative isolate flex h-80 flex-col items-center justify-center overflow-hidden px-6 text-center">
                <StaffLines variant="arc" className="text-paper/20 absolute inset-x-0 top-6 -z-10 h-56 w-full" />
                <MapPin className="text-gold size-10" aria-hidden="true" />
                <p className="font-display mt-4 text-xl font-extrabold">Mapa a ser adicionado</p>
                <p className="text-paper/75 mt-2 max-w-md text-sm">O mapa aparecerá aqui quando o endereço oficial da instituição for informado.</p>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
