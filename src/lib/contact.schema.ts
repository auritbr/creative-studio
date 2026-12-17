import { z } from "zod";

export const assuntos = [
  "Oficinas e formação musical",
  "Projetos",
  "Apresentações",
  "Ações culturais e sociais",
  "Parcerias",
  "Como participar",
  "Outro assunto",
] as const;

export const contactSchema = z.object({
  nome: z.string().trim().min(3, "Informe seu nome completo.").max(120, "Use no máximo 120 caracteres."),
  email: z.string().trim().email("Informe um e-mail válido.").max(255, "Use no máximo 255 caracteres."),
  telefone: z
    .string()
    .trim()
    .max(30, "Use no máximo 30 caracteres.")
    .regex(/^[0-9()+\-\s]*$/, "Use apenas números, espaços e os sinais ( ) + -."),
  assunto: z.enum(assuntos, { message: "Escolha um assunto." }),
  mensagem: z.string().trim().min(10, "Escreva uma mensagem com pelo menos 10 caracteres.").max(2000, "Use no máximo 2000 caracteres."),
  consentimento: z.boolean().refine((v) => v, "É necessário autorizar o tratamento dos dados para enviar a mensagem."),
  site: z.string().max(200).optional(), // campo oculto contra envios automáticos
});

export type ContactInput = z.infer<typeof contactSchema>;
