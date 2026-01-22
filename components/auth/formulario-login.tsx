"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";

export function FormularioLogin() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const { setAuth } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErro(data.error || "Erro ao fazer login");
        return;
      }

      // Salva o usuário e token no estado global
      setAuth(data.user, data.token);

      // Redireciona para o dashboard
      router.push("/inicio");
    } catch (error) {
      setErro("Erro ao conectar com o servidor");
      console.error("Erro no login:", error);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center justify-center w-full max-w-sm mx-auto"
    >
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Bem-vindo de volta
        </h1>
        <p className="text-sm text-muted-foreground">
          Entre com sua conta para continuar
        </p>
      </div>

      {erro && (
        <div className="w-full mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
          {erro}
        </div>
      )}

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="form-email">Email</FieldLabel>
          <Input
            id="form-email"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={carregando}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="form-password">Senha</FieldLabel>
          <Input
            id="form-password"
            type="password"
            placeholder="••••••••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            disabled={carregando}
          />
        </Field>
        <Button type="submit" disabled={carregando} className="w-full">
          {carregando ? "Entrando..." : "Entrar"}
        </Button>
        <FieldDescription className="text-center text-sm text-muted-foreground">
          Ao entrar, você concorda com nossos{" "}
          <Link href="/termos-de-uso" className="hover:text-foreground">
            Termos de Uso
          </Link>{" "}
          e{" "}
          <Link
            href="/politica-de-privacidade"
            className="hover:text-foreground"
          >
            Política de Privacidade
          </Link>
          .
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}
