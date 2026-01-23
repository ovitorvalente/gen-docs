import { NextResponse } from "next/server";
import { verificarToken } from "@/lib/auth";
import { sugerirMelhorias } from "@/lib/gemini";
import { z } from "zod";

const sugerirMelhoriasSchema = z.object({
  titulo: z.string().min(3, "Título deve ter no mínimo 3 caracteres"),
  conteudo: z.string().min(10, "Conteúdo deve ter no mínimo 10 caracteres"),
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
    const { titulo, conteudo } = sugerirMelhoriasSchema.parse(body);

    const resultado = await sugerirMelhorias(titulo, conteudo);

    return NextResponse.json({
      success: true,
      sugestoes: resultado.sugestoes,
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

    console.error("Erro ao sugerir melhorias com IA:", error);
    return NextResponse.json(
      { error: "Erro ao sugerir melhorias com IA" },
      { status: 500 }
    );
  }
}
