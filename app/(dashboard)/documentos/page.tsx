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
import { Badge } from "@/components/ui/badge";
import { Plus, Eye, File } from "lucide-react";
import Link from "next/link";

interface Documento {
  id: string;
  titulo: string;
  tipo: string;
  status: string;
  criadoEm: string;
}

export default function DocumentosPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    carregarDocumentos();
  }, [isAuthenticated, router]);

  const carregarDocumentos = async () => {
    try {
      const response = await fetch("/api/documentos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setDocumentos(data.documentos);
      }
    } catch (error) {
      console.error("Erro ao carregar documentos:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      rascunho: "secondary",
      finalizado: "default",
      arquivado: "outline",
    };

    return (
      <Badge variant={variants[status] || "default"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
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
          <h1 className="text-3xl font-bold mb-2">Documentos</h1>
          <p className="text-muted-foreground">
            Gerencie seus documentos gerados
          </p>
        </div>
        <Link href="/documentos/novo">
          <Button className="gap-2">
            <Plus className="size-4" />
            Novo Documento
          </Button>
        </Link>
      </div>

      {documentos.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-12 text-center">
          <File className="size-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">
            Nenhum documento gerado
          </h3>
          <p className="text-muted-foreground mb-4">
            Crie seu primeiro documento a partir de um template
          </p>
          <Link href="/documentos/novo">
            <Button>Criar Documento</Button>
          </Link>
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Criado em</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documentos.map((documento) => (
                <TableRow key={documento.id}>
                  <TableCell className="font-medium">
                    {documento.titulo}
                  </TableCell>
                  <TableCell>{documento.tipo}</TableCell>
                  <TableCell>{getStatusBadge(documento.status)}</TableCell>
                  <TableCell>
                    {new Date(documento.criadoEm).toLocaleDateString("pt-BR")}
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/documentos/${documento.id}`}>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Eye className="size-4" />
                        Visualizar
                      </Button>
                    </Link>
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
