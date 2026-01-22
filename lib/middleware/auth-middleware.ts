import { NextRequest, NextResponse } from "next/server";
import { validarSessao } from "../auth";

export async function authMiddleware(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value ||
    request.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.json(
      { error: "Não autenticado" },
      { status: 401 }
    );
  }

  const sessao = await validarSessao(token);

  if (!sessao) {
    return NextResponse.json(
      { error: "Sessão inválida ou expirada" },
      { status: 401 }
    );
  }

  // Adiciona o usuário ao request para uso posterior
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-id", sessao.userId);
  requestHeaders.set("x-user-email", sessao.user.email);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}
