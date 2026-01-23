-- Migration: Atualizar schema de templates e documentos

-- 1. Alterar tabela templates
ALTER TABLE "templates" 
  ADD COLUMN IF NOT EXISTS "titulo" TEXT,
  ADD COLUMN IF NOT EXISTS "imageUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "rules" TEXT;

-- Copiar dados existentes de 'nome' para 'titulo'
UPDATE "templates" SET "titulo" = "nome" WHERE "titulo" IS NULL;

-- Tornar titulo obrigatório
ALTER TABLE "templates" ALTER COLUMN "titulo" SET NOT NULL;

-- Remover colunas antigas
ALTER TABLE "templates" 
  DROP COLUMN IF EXISTS "nome",
  DROP COLUMN IF EXISTS "descricao",
  DROP COLUMN IF EXISTS "categoria",
  DROP COLUMN IF EXISTS "variaveis",
  DROP COLUMN IF EXISTS "publico",
  DROP COLUMN IF EXISTS "ativo";

-- 2. Alterar tabela documentos
ALTER TABLE "documentos"
  ADD COLUMN IF NOT EXISTS "tipo" TEXT;

-- Definir um tipo padrão para documentos existentes
UPDATE "documentos" SET "tipo" = 'Documento' WHERE "tipo" IS NULL;

-- Tornar tipo obrigatório
ALTER TABLE "documentos" ALTER COLUMN "tipo" SET NOT NULL;

-- Remover colunas antigas
ALTER TABLE "documentos"
  DROP COLUMN IF EXISTS "templateId",
  DROP COLUMN IF EXISTS "dados",
  DROP COLUMN IF EXISTS "imagemUrl";
