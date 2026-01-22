"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Inicio() {
  const { user, token, clearAuth, isAuthenticated } = useAuth();
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const handleLogout = async () => {
    setCarregando(true);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    } finally {
      clearAuth();
      router.push("/login");
      setCarregando(false);
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin size-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Bem-vindo, {user.nome}!
            </h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            disabled={carregando}
          >
            {carregando ? "Saindo..." : "Sair"}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="p-6 border border-border bg-card rounded-lg">
            <h3 className="text-lg font-medium mb-2">Documentos</h3>
            <p className="text-3xl font-bold text-primary mb-2">0</p>
            <p className="text-sm text-muted-foreground">
              Nenhum documento criado ainda
            </p>
          </div>

          <div className="p-6 border border-border bg-card rounded-lg">
            <h3 className="text-lg font-medium mb-2">Templates</h3>
            <p className="text-3xl font-bold text-primary mb-2">+100</p>
            <p className="text-sm text-muted-foreground">
              Modelos disponíveis
            </p>
          </div>

          <div className="p-6 border border-border bg-card rounded-lg">
            <h3 className="text-lg font-medium mb-2">Status</h3>
            <p className="text-3xl font-bold text-green-500 mb-2">Ativo</p>
            <p className="text-sm text-muted-foreground">
              Conta verificada
            </p>
          </div>
        </div>

        <div className="mt-8 p-6 border border-dashed border-border bg-muted/30 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Começar a criar</h2>
          <p className="text-muted-foreground mb-4">
            Escolha um template e comece a criar seus documentos profissionais
            em minutos.
          </p>
          <Button>Criar Documento</Button>
        </div>
      </div>
    </div>
  );
}
