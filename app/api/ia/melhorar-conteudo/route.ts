import { NextResponse } from "next/server";
import { verificarToken } from "@/lib/auth";
import { melhorarConteudo } from "@/lib/gemini";
import { z } from "zod";

const melhorarConteudoSchema = z.object({
  conteudo: z.string().min(10, "Conteúdo deve ter no mínimo 10 caracteres"),
  tipo: z.string().default("geral"),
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
    const { conteudo, tipo } = melhorarConteudoSchema.parse(body);

    const conteudoMelhorado = await melhorarConteudo(conteudo, tipo);

    return NextResponse.json({
      success: true,
      conteudo: conteudoMelhorado,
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

    console.error("Erro ao melhorar conteúdo com IA:", error);
    return NextResponse.json(
      { error: "Erro ao melhorar conteúdo com IA" },
      { status: 500 }
    );
  }
}
