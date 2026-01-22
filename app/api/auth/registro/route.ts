import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashSenha, gerarToken, criarSessao } from "@/lib/auth";
import { registroSchema } from "@/lib/validations/auth";
import { z } from "zod";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Valida os dados com Zod
    const dadosValidados = registroSchema.parse(body);

    // Verifica se o email já existe
    const usuarioExistente = await prisma.user.findUnique({
      where: { email: dadosValidados.email },
    });

    if (usuarioExistente) {
      return NextResponse.json(
        { error: "Email já cadastrado" },
        { status: 400 }
      );
    }

    // Hash da senha
    const senhaHash = await hashSenha(dadosValidados.senha);

    // Cria o usuário
    const usuario = await prisma.user.create({
      data: {
        nome: dadosValidados.nome,
        email: dadosValidados.email,
        senha: senhaHash,
      },
    });

    // Gera token JWT
    const token = gerarToken({
      userId: usuario.id,
      email: usuario.email,
    });

    // Cria sessão no banco
    await criarSessao(usuario.id, token);

    // Remove senha do retorno
    const { senha: _, ...usuarioSemSenha } = usuario;

    return NextResponse.json({
      success: true,
      user: usuarioSemSenha,
      token,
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

    console.error("Erro ao registrar usuário:", error);
    return NextResponse.json(
      { error: "Erro ao criar usuário" },
      { status: 500 }
    );
  }
}
