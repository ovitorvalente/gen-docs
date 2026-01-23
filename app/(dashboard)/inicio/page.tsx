"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FileText, File, Plus } from "lucide-react";
import Link from "next/link";

export default function Inicio() {
  const { user, isAuthenticated, token } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    documentos: 0,
    templates: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    carregarEstatisticas();
  }, [isAuthenticated, router]);

  const carregarEstatisticas = async () => {
    try {
      const [resDocumentos, resTemplates] = await Promise.all([
        fetch("/api/documentos", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/templates", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const [dataDocumentos, dataTemplates] = await Promise.all([
        resDocumentos.json(),
        resTemplates.json(),
      ]);

      setStats({
        documentos: dataDocumentos.documentos?.length || 0,
        templates: dataTemplates.templates?.length || 0,
      });
    } catch (error) {
      console.error("Erro ao carregar estatísticas:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user || loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin size-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Bem-vindo, {user.nome}!
        </h1>
        <p className="text-muted-foreground">
          Gerencie seus documentos e templates
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <div className="p-6 border border-border bg-card rounded-lg hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Documentos</h3>
            <File className="size-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-primary mb-2">
            {stats.documentos}
          </p>
          <p className="text-sm text-muted-foreground">
            {stats.documentos === 0
              ? "Nenhum documento criado ainda"
              : "Documentos gerados"}
          </p>
        </div>

        <div className="p-6 border border-border bg-card rounded-lg hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Templates</h3>
            <FileText className="size-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-primary mb-2">
            {stats.templates}
          </p>
          <p className="text-sm text-muted-foreground">
            {stats.templates === 0
              ? "Nenhum template criado"
              : "Modelos disponíveis"}
          </p>
        </div>

        <div className="p-6 border border-border bg-card rounded-lg hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Status</h3>
            <div className="size-3 rounded-full bg-green-500" />
          </div>
          <p className="text-3xl font-bold text-green-500 mb-2">Ativo</p>
          <p className="text-sm text-muted-foreground">Conta verificada</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 border border-dashed border-border bg-muted/30 rounded-lg">
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <FileText className="size-5" />
            Templates
          </h2>
          <p className="text-muted-foreground mb-4">
            {stats.templates === 0
              ? "Crie seu primeiro template para começar a gerar documentos personalizados."
              : "Gerencie seus templates ou crie novos modelos de documentos."}
          </p>
          <div className="flex items-center gap-2">
            {stats.templates === 0 ? (
              <Link href="/templates/novo">
                <Button className="gap-2">
                  <Plus className="size-4" />
                  Criar Template
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/templates">
                  <Button variant="outline">Ver Templates</Button>
                </Link>
                <Link href="/templates/novo">
                  <Button className="gap-2">
                    <Plus className="size-4" />
                    Novo Template
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="p-6 border border-dashed border-border bg-muted/30 rounded-lg">
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <File className="size-5" />
            Documentos
          </h2>
          <p className="text-muted-foreground mb-4">
            {stats.templates === 0
              ? "Você precisa criar um template antes de gerar documentos."
              : stats.documentos === 0
              ? "Escolha um template e comece a gerar seus documentos profissionais."
              : "Visualize seus documentos ou gere novos."}
          </p>
          <div className="flex items-center gap-2">
            {stats.templates === 0 ? (
              <Button disabled>Criar Documento</Button>
            ) : stats.documentos === 0 ? (
              <Link href="/documentos/novo">
                <Button className="gap-2">
                  <Plus className="size-4" />
                  Criar Documento
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/documentos">
                  <Button variant="outline">Ver Documentos</Button>
                </Link>
                <Link href="/documentos/novo">
                  <Button className="gap-2">
                    <Plus className="size-4" />
                    Novo Documento
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
