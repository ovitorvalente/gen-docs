"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { PreviewDocumento } from "@/components/features/preview-documento";
import { gerarPDF } from "@/lib/pdf-generator";
import { ArrowLeft, Printer, Download, FileText } from "lucide-react";
import Link from "next/link";

interface Documento {
  id: string;
  titulo: string;
  tipo: string;
  conteudo: string;
  status: string;
  criadoEm: string;
}

export default function VisualizarDocumentoPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();
  const params = useParams();
  const documentoId = params.id as string;
  
  const [documento, setDocumento] = useState<Documento | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    carregarDocumento();
  }, [isAuthenticated, router, documentoId]);

  const carregarDocumento = async () => {
    try {
      const response = await fetch(`/api/documentos/${documentoId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setDocumento(data.documento);
      } else {
        alert("Documento não encontrado");
        router.push("/documentos");
      }
    } catch (error) {
      console.error("Erro ao carregar documento:", error);
      alert("Erro ao carregar documento");
      router.push("/documentos");
    } finally {
      setLoading(false);
    }
  };

  const handleImprimir = () => {
    window.print();
  };

  const handleExportarHTML = () => {
    if (!documento) return;

    const blob = new Blob([documento.conteudo], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${documento.titulo}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportarPDF = async () => {
    if (!documento) return;
    
    try {
      await gerarPDF("documento-preview", `${documento.titulo}.pdf`);
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      alert("Erro ao gerar PDF");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin size-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!documento) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 no-print">
        <Link href="/documentos">
          <Button variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="size-4" />
            Voltar
          </Button>
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">{documento.titulo}</h1>
            <p className="text-muted-foreground">
              {documento.tipo} - Criado em{" "}
              {new Date(documento.criadoEm).toLocaleDateString("pt-BR")}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleImprimir} className="gap-2">
              <Printer className="size-4" />
              Imprimir
            </Button>
            <Button variant="outline" onClick={handleExportarPDF} className="gap-2">
              <FileText className="size-4" />
              Exportar PDF
            </Button>
            <Button variant="outline" onClick={handleExportarHTML} className="gap-2">
              <Download className="size-4" />
              Exportar HTML
            </Button>
          </div>
        </div>
      </div>

      <div id="documento-preview">
        <PreviewDocumento
          conteudo={documento.conteudo}
          titulo={documento.titulo}
        />
      </div>

      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          header,
          footer {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
