"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2, FileText } from "lucide-react";
import Link from "next/link";
import { PreviewTemplatePDF } from "@/components/features/preview-template-pdf";

interface Template {
  id: string;
  titulo: string;
  conteudo: string;
  imageUrl?: string | null;
  localPadrao?: string | null;
  criadoEm: string;
  atualizadoEm: string;
}

export default function TemplatesPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    carregarTemplates();
  }, [isAuthenticated, router]);

  const carregarTemplates = async () => {
    try {
      const response = await fetch("/api/templates", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        console.log(`[Templates Page] Carregados: ${data.templates?.length || 0} template(s)`);
        setTemplates(data.templates || []);
      } else {
        console.error("[Templates Page] Erro na resposta:", data);
        alert(data.error || "Erro ao carregar templates");
      }
    } catch (error) {
      console.error("[Templates Page] Erro ao carregar templates:", error);
      alert("Erro ao carregar templates. Verifique o console.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletar = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este template?")) {
      return;
    }

    try {
      const response = await fetch(`/api/templates/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setTemplates(templates.filter((t) => t.id !== id));
      } else {
        alert("Erro ao deletar template");
      }
    } catch (error) {
      console.error("Erro ao deletar template:", error);
      alert("Erro ao deletar template");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin size-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Templates</h1>
          <p className="text-muted-foreground">
            Gerencie seus modelos de documentos
          </p>
        </div>
        <Link href="/templates/novo">
          <Button className="gap-2">
            <Plus className="size-4" />
            Novo Template
          </Button>
        </Link>
      </div>

      {templates.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-12 text-center">
          <FileText className="size-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">
            Nenhum template criado
          </h3>
          <p className="text-muted-foreground mb-4">
            Crie seu primeiro template para começar a gerar documentos
          </p>
          <Link href="/templates/novo">
            <Button>Criar Template</Button>
          </Link>
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Criado em</TableHead>
                <TableHead>Atualizado em</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {templates.map((template) => (
                <TableRow key={template.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      {template.imageUrl && (
                        <img
                          src={template.imageUrl}
                          alt={template.titulo}
                          className="size-8 object-cover rounded"
                        />
                      )}
                      {template.titulo}
                    </div>
                  </TableCell>
                  <TableCell>
                    {new Date(template.criadoEm).toLocaleDateString("pt-BR")}
                  </TableCell>
                  <TableCell>
                    {new Date(template.atualizadoEm).toLocaleDateString(
                      "pt-BR"
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <PreviewTemplatePDF template={template} />
                      <Link href={`/templates/${template.id}/editar`}>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Pencil className="size-4" />
                          Editar
                        </Button>
                      </Link>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="gap-2"
                        onClick={() => handleDeletar(template.id)}
                      >
                        <Trash2 className="size-4" />
                        Deletar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
