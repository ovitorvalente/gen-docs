import { NextResponse } from "next/server";
import { validarSessao } from "@/lib/auth";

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

    // Valida a sessão
    const sessao = await validarSessao(token);

    if (!sessao) {
      return NextResponse.json(
        { error: "Sessão inválida ou expirada" },
        { status: 401 }
      );
    }

    // Remove senha do retorno
    const { senha: _, ...usuarioSemSenha } = sessao.user;

    return NextResponse.json({
      success: true,
      user: usuarioSemSenha,
    });
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return NextResponse.json(
      { error: "Erro ao buscar usuário" },
      { status: 500 }
    );
  }
}
