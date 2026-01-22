export interface User {
  id: string;
  email: string;
  nome: string;
  ativo: boolean;
  criadoEm: Date;
  atualizadoEm: Date;
}

export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  criadoEm: Date;
  user?: User;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: User;
  token?: string;
  error?: string;
}
