"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PreviewDocumento } from "./preview-documento";
import { processarTemplate, injetarDadosAutomaticos } from "@/lib/template-processor";
import { gerarPDF } from "@/lib/pdf-generator";
import { FileText, Download, Eye } from "lucide-react";

interface PreviewTemplatePDFProps {
  template: {
    id: string;
    titulo: string;
    conteudo: string;
    imageUrl?: string | null;
    localPadrao?: string | null;
  };
}

// Gera dados de exemplo para preview do template
function gerarDadosExemplo(): Record<string, string> {
  return {
    nome: "João Silva",
    documento_identidade: "12.345.678-9",
    orgao_expedidor: "SSP/RJ",
    cpf: "123.456.789-00",
    nacionalidade: "Brasileiro",
    telefone: "(24) 99999-9999",
    email: "joao.silva@exemplo.com",
    naturalidade: "Volta Redonda/RJ",
    endereco: "Rua Exemplo, 123",
    bairro: "Centro",
    cidade: "Volta Redonda",
    cep: "27200-000",
    uf: "RJ",
    complemento: "Apto 101",
    nome_completo: "João Silva",
  };
}

export function PreviewTemplatePDF({ template }: PreviewTemplatePDFProps) {
  const [open, setOpen] = useState(false);
  const [gerandoPDF, setGerandoPDF] = useState(false);

  // Gerar dados de exemplo
  const dadosExemplo = gerarDadosExemplo();
  const dadosCompletos = injetarDadosAutomaticos(dadosExemplo, template.localPadrao);

  // Processar template com dados de exemplo
  let conteudoProcessado = processarTemplate(
    template.conteudo,
    dadosCompletos,
    template.localPadrao
  );

  // Substituir placeholder de imagem ANTES de processar outros dados
  if (template.imageUrl) {
    conteudoProcessado = conteudoProcessado.replaceAll("{{imageUrl}}", template.imageUrl);
  } else {
    // Se não houver imageUrl, remover o placeholder para evitar 404
    conteudoProcessado = conteudoProcessado.replaceAll("{{imageUrl}}", "");
  }

  const conteudoFinal = conteudoProcessado;

  const handleGerarPDF = async () => {
    setGerandoPDF(true);
    try {
      // Criar um elemento temporário para o PDF
      const tempId = `preview-template-${template.id}`;
      
      // Aguardar um pouco para garantir que o DOM está atualizado e imagens carregadas
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Verificar se o elemento existe
      const elemento = document.getElementById(tempId);
      if (!elemento) {
        throw new Error("Elemento de preview não encontrado");
      }

      // Aguardar carregamento de imagens
      const imagens = elemento.querySelectorAll("img");
      await Promise.all(
        Array.from(imagens).map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            setTimeout(reject, 5000); // Timeout de 5s
          });
        })
      );

      await gerarPDF(tempId, `${template.titulo}-preview.pdf`);
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      alert("Erro ao gerar PDF. Verifique o console para mais detalhes.");
    } finally {
      setGerandoPDF(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Eye className="size-4" />
          Visualizar PDF
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-4xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <FileText className="size-5" />
            Preview do Template: {template.titulo}
          </SheetTitle>
          <SheetDescription>
            Este é um preview com dados de exemplo. O documento real será gerado com os dados informados pelo usuário.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-4 mt-6">
          <div className="flex items-center justify-end p-4 bg-muted/50 rounded-lg">
            <Button
              onClick={handleGerarPDF}
              disabled={gerandoPDF}
              className="gap-2"
            >
              {gerandoPDF ? (
                <>
                  <div className="animate-spin size-4 border-2 border-white border-t-transparent rounded-full" />
                  Gerando...
                </>
              ) : (
                <>
                  <Download className="size-4" />
                  Baixar PDF
                </>
              )}
            </Button>
          </div>

          <div id={`preview-template-${template.id}`}>
            <PreviewDocumento
              conteudo={conteudoFinal}
              imagemUrl={template.imageUrl}
              titulo={template.titulo}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
