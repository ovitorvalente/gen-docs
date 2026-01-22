import { NextResponse } from "next/server";
import { invalidarSessao } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");

    if (token) {
      // Invalida a sessão se houver token
      await invalidarSessao(token);
    }

    // Cria resposta e remove o cookie
    const response = NextResponse.json({
      success: true,
      message: "Logout realizado com sucesso",
    });

    // Remove o cookie de autenticação
    response.cookies.delete("auth-token");

    return response;
  } catch (error) {
    console.error("Erro ao fazer logout:", error);
    
    // Mesmo com erro, remove o cookie
    const response = NextResponse.json(
      { error: "Erro ao fazer logout" },
      { status: 500 }
    );
    response.cookies.delete("auth-token");
    
    return response;
  }
}
