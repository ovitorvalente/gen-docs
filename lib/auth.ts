import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-change-in-production";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

export interface JWTPayload {
  userId: string;
  email: string;
}

// Gera um hash da senha usando bcrypt
export async function hashSenha(senha: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(senha, salt);
}

// Compara uma senha em texto plano com um hash
export async function compararSenha(
  senha: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(senha, hash);
}

// Gera um token JWT
export function gerarToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  } as jwt.SignOptions);
}

// Verifica e decodifica um token JWT
export function verificarToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

// Cria uma sessão no banco de dados
export async function criarSessao(userId: string, token: string) {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 dias

  return prisma.session.create({
    data: {
      userId,
      token,
      expiresAt,
    },
  });
}

// Valida uma sessão no banco de dados
export async function validarSessao(token: string) {
  const sessao = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!sessao) {
    return null;
  }

  // Verifica se a sessão expirou
  if (sessao.expiresAt < new Date()) {
    await prisma.session.delete({ where: { id: sessao.id } });
    return null;
  }

  return sessao;
}

// Invalida uma sessão (logout)
export async function invalidarSessao(token: string) {
  try {
    await prisma.session.delete({ where: { token } });
    return true;
  } catch (error) {
    return false;
  }
}

// Limpa sessões expiradas do banco de dados
export async function limparSessoesExpiradas() {
  const agora = new Date();
  return prisma.session.deleteMany({
    where: {
      expiresAt: {
        lt: agora,
      },
    },
  });
}
