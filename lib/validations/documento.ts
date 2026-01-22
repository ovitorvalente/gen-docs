import { z } from "zod";

export const criarDocumentoSchema = z.object({
  titulo: z
    .string()
    .min(3, "Título deve ter no mínimo 3 caracteres")
    .max(200, "Título deve ter no máximo 200 caracteres"),
  tipo: z
    .string()
    .min(3, "Tipo deve ter no mínimo 3 caracteres")
    .max(50, "Tipo deve ter no máximo 50 caracteres"),
  conteudo: z
    .string()
    .min(10, "Conteúdo deve ter no mínimo 10 caracteres"),
});

export const atualizarDocumentoSchema = z.object({
  titulo: z
    .string()
    .min(3, "Título deve ter no mínimo 3 caracteres")
    .max(200, "Título deve ter no máximo 200 caracteres")
    .optional(),
  tipo: z
    .string()
    .min(3, "Tipo deve ter no mínimo 3 caracteres")
    .max(50, "Tipo deve ter no máximo 50 caracteres")
    .optional(),
  conteudo: z
    .string()
    .min(10, "Conteúdo deve ter no mínimo 10 caracteres")
    .optional(),
  status: z
    .enum(["rascunho", "finalizado", "arquivado"])
    .optional(),
});

export type CriarDocumentoInput = z.infer<typeof criarDocumentoSchema>;
export type AtualizarDocumentoInput = z.infer<typeof atualizarDocumentoSchema>;
