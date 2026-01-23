import { z } from "zod";

export const criarTemplateSchema = z.object({
  titulo: z
    .string()
    .min(3, "Título deve ter no mínimo 3 caracteres")
    .max(200, "Título deve ter no máximo 200 caracteres"),
  conteudo: z
    .string()
    .min(10, "Conteúdo deve ter no mínimo 10 caracteres"),
  rules: z
    .string()
    .max(1000, "Regras devem ter no máximo 1000 caracteres")
    .optional()
    .nullable(),
  imageUrl: z
    .string()
    .url("URL da imagem inválida")
    .optional()
    .nullable(),
  localPadrao: z
    .string()
    .max(100, "Local padrão deve ter no máximo 100 caracteres")
    .optional()
    .nullable(),
  builderData: z
    .any() // JSON object - validação mais específica pode ser feita depois
    .optional()
    .nullable(),
});

export const atualizarTemplateSchema = z.object({
  titulo: z
    .string()
    .min(3, "Título deve ter no mínimo 3 caracteres")
    .max(200, "Título deve ter no máximo 200 caracteres")
    .optional(),
  conteudo: z
    .string()
    .min(10, "Conteúdo deve ter no mínimo 10 caracteres")
    .optional(),
  rules: z
    .string()
    .max(1000, "Regras devem ter no máximo 1000 caracteres")
    .optional()
    .nullable(),
  imageUrl: z
    .string()
    .url("URL da imagem inválida")
    .optional()
    .nullable(),
  localPadrao: z
    .string()
    .max(100, "Local padrão deve ter no máximo 100 caracteres")
    .optional()
    .nullable(),
  builderData: z
    .any() // JSON object
    .optional()
    .nullable(),
});

export type CriarTemplateInput = z.infer<typeof criarTemplateSchema>;
export type AtualizarTemplateInput = z.infer<typeof atualizarTemplateSchema>;
