import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verificarToken } from "@/lib/auth";
import { injetarDadosAutomaticos, processarTemplate } from "@/lib/template-processor";
import { z } from "zod";

const gerarDocumentoSchema = z.object({
  templateId: z.string().uuid("ID do template inválido"),
  titulo: z
    .string()
    .min(3, "Título deve ter no mínimo 3 caracteres")
    .max(200, "Título deve ter no máximo 200 caracteres"),
  dados: z.record(z.string(), z.string()),
});

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json(
        { error: "Token não fornecido" },
        { status: 401 }
      );
    }

    const payload = verificarToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Token inválido" }, { status: 401 });
    }

    const documentos = await prisma.documento.findMany({
      where: {
        userId: payload.userId,
      },
      orderBy: {
        criadoEm: "desc",
      },
    });

    return NextResponse.json({ documentos });
  } catch (error) {
    console.error("Erro ao buscar documentos:", error);
    return NextResponse.json(
      { error: "Erro ao buscar documentos" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json(
        { error: "Token não fornecido" },
        { status: 401 }
      );
    }

    const payload = verificarToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Token inválido" }, { status: 401 });
    }

    const body = await request.json();
    const dadosValidados = gerarDocumentoSchema.parse(body);

    // Buscar o template
    const template = await prisma.template.findUnique({
      where: {
        id: dadosValidados.templateId,
      },
    });

    if (!template) {
      return NextResponse.json(
        { error: "Template não encontrado" },
        { status: 404 }
      );
    }

    // Injetar dados automáticos (data e local)
    const dadosCompletos = injetarDadosAutomaticos(
      dadosValidados.dados,
      template.localPadrao
    );

    // Processar o template substituindo placeholders
    let conteudoProcessado = processarTemplate(
      template.conteudo,
      dadosValidados.dados,
      template.localPadrao
    );

    // Substituir placeholder de imagem pela URL do template
    if (template.imageUrl) {
      conteudoProcessado = conteudoProcessado.replaceAll(
        "{{imageUrl}}",
        template.imageUrl
      );
    } else {
      // Se não houver imagem, remover a tag img
      conteudoProcessado = conteudoProcessado.replace(
        /<img[^>]*src="\{\{imageUrl\}\}"[^>]*>/gi,
        ""
      );
    }

    // Gerar título automaticamente: {Nome do Cliente} - {Data}
    const nomeCliente = dadosValidados.dados.nome || "Documento";
    const dataAtual = new Date().toLocaleDateString("pt-BR");
    const tituloAutomatico = `${nomeCliente} - ${dataAtual}`;

    // Criar o documento
    const documento = await prisma.documento.create({
      data: {
        titulo: tituloAutomatico,
        tipo: template.titulo,
        conteudo: conteudoProcessado,
        status: "finalizado",
        userId: payload.userId,
      },
    });

    return NextResponse.json(
      { success: true, documento },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Dados inválidos",
          details: error.issues.map((err: z.ZodIssue) => ({
            field: err.path.join("."),
            message: err.message,
          })),
        },
        { status: 400 }
      );
    }

    console.error("Erro ao criar documento:", error);
    return NextResponse.json(
      { error: "Erro ao criar documento" },
      { status: 500 }
    );
  }
}
