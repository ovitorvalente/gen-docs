import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verificarToken } from "@/lib/auth";
import { criarTemplateSchema } from "@/lib/validations/template";
import { z } from "zod";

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

    // Buscar todos os templates (próprios + públicos/padrão)
    const templates = await prisma.template.findMany({
      orderBy: {
        criadoEm: "desc",
      },
    });

    console.log(`[API Templates] Retornando ${templates.length} template(s)`);

    return NextResponse.json({ templates });
  } catch (error) {
    console.error("Erro ao buscar templates:", error);
    return NextResponse.json(
      { error: "Erro ao buscar templates" },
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

    // Verificar se o usuário existe
    const usuario = await prisma.user.findUnique({
      where: { id: payload.userId },
    });

    if (!usuario) {
      return NextResponse.json(
        { 
          error: "Usuário não encontrado. Faça logout e login novamente.",
          code: "USER_NOT_FOUND" 
        },
        { status: 401 }
      );
    }

    const body = await request.json();
    const dadosValidados = criarTemplateSchema.parse(body);

    const template = await prisma.template.create({
      data: {
        ...dadosValidados,
        userId: payload.userId,
      },
    });

    return NextResponse.json(
      { success: true, template },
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

    console.error("Erro ao criar template:", error);
    return NextResponse.json(
      { error: "Erro ao criar template" },
      { status: 500 }
    );
  }
}
