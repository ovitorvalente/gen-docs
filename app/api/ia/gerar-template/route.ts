import { NextResponse } from "next/server";
import { verificarToken } from "@/lib/auth";
import { gerarTemplate } from "@/lib/gemini";
import { z } from "zod";

const gerarTemplateSchema = z.object({
  descricao: z.string().min(10, "Descrição deve ter no mínimo 10 caracteres"),
});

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
    const { descricao } = gerarTemplateSchema.parse(body);

    const resultado = await gerarTemplate(descricao);

    return NextResponse.json({
      success: true,
      template: resultado,
    });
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

    console.error("Erro ao gerar template com IA:", error);
    return NextResponse.json(
      { error: "Erro ao gerar template com IA" },
      { status: 500 }
    );
  }
}
