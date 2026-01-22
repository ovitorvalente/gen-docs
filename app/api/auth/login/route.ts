import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { compararSenha, gerarToken, criarSessao } from "@/lib/auth";
import { loginSchema } from "@/lib/validations/auth";
import { z } from "zod";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Valida os dados com Zod
    const dadosValidados = loginSchema.parse(body);

    // Busca o usuário
    const usuario = await prisma.user.findUnique({
      where: { email: dadosValidados.email },
    });

    if (!usuario) {
      return NextResponse.json(
        { error: "Email ou senha incorretos" },
        { status: 401 }
      );
    }

    // Verifica se o usuário está ativo
    if (!usuario.ativo) {
      return NextResponse.json(
        { error: "Usuário inativo" },
        { status: 401 }
      );
    }

    // Verifica a senha
    const senhaValida = await compararSenha(dadosValidados.senha, usuario.senha);

    if (!senhaValida) {
      return NextResponse.json(
        { error: "Email ou senha incorretos" },
        { status: 401 }
      );
    }

    // Gera token JWT
    const token = gerarToken({
      userId: usuario.id,
      email: usuario.email,
    });

    // Cria sessão no banco
    await criarSessao(usuario.id, token);

    // Remove senha do retorno
    const { senha: _, ...usuarioSemSenha } = usuario;

    // Cria resposta com cookie
    const response = NextResponse.json({
      success: true,
      user: usuarioSemSenha,
      token,
    });

    // Define o cookie para o middleware
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      path: "/",
    });

    return response;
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

    console.error("Erro ao fazer login:", error);
    return NextResponse.json(
      { error: "Erro ao fazer login" },
      { status: 500 }
    );
  }
}
