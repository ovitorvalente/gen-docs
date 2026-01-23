import { NextResponse } from "next/server";
import { verificarToken } from "@/lib/auth";
import { extrairDadosEstruturados } from "@/lib/gemini";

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
    const { textoLivre, camposEsperados } = body;

    if (!textoLivre || !camposEsperados) {
      return NextResponse.json(
        { error: "Texto livre e campos esperados são obrigatórios" },
        { status: 400 }
      );
    }

    const resultado = await extrairDadosEstruturados(
      textoLivre,
      camposEsperados
    );

    return NextResponse.json({
      success: true,
      dados: resultado.dados,
      avisos: resultado.avisos || [],
    });
  } catch (error: any) {
    console.error("Erro ao extrair dados com IA:", error);
    return NextResponse.json(
      { error: error.message || "Erro ao extrair dados com IA" },
      { status: 500 }
    );
  }
}
