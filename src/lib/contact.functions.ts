import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { contactSchema } from "./contact.schema";

export const enviarContato = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      full_name: data.nome,
      email: data.email,
      phone: data.telefone || null,
      subject: data.assunto,
      message: data.mensagem,
      consent: data.consentimento,
    });
    if (error) {
      console.error("contact insert failed", error.message);
      return { ok: false as const };
    }
    if (data.site) return { ok: true as const }; // envio automático: guardado, sem aviso por e-mail
    const result = await notifyOwner(
      {
        subject: "Nova mensagem pelo formulário de contato do site",
        text: `Nome: ${data.nome}\nE-mail: ${data.email}\nTelefone: ${data.telefone || "não informado"}\nAssunto: ${data.assunto}\n\n${data.mensagem}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
