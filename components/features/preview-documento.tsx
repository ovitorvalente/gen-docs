"use client";

import { Card } from "@/components/ui/card";

interface PreviewDocumentoProps {
  conteudo: string;
  imagemUrl?: string | null;
  titulo?: string;
}

export function PreviewDocumento({
  conteudo,
  imagemUrl,
  titulo,
}: PreviewDocumentoProps) {
  // Substituir placeholder de imagem no conteúdo HTML
  let conteudoProcessado = conteudo;
  
  if (imagemUrl) {
    // Substituir {{imageUrl}} em qualquer lugar do HTML
    conteudoProcessado = conteudoProcessado.replaceAll("{{imageUrl}}", imagemUrl);
    // Também substituir em tags img
    conteudoProcessado = conteudoProcessado.replace(
      /<img([^>]*)\s+src=["']{{imageUrl}}["']([^>]*)>/gi,
      `<img$1 src="${imagemUrl}"$2>`
    );
  } else {
    // Remover placeholder se não houver imagem
    conteudoProcessado = conteudoProcessado.replaceAll("{{imageUrl}}", "");
    // Remover tags img com {{imageUrl}}
    conteudoProcessado = conteudoProcessado.replace(
      /<img[^>]*\s+src=["']{{imageUrl}}["'][^>]*>/gi,
      ""
    );
  }

  return (
    <Card 
      className="p-8 min-h-[600px]" 
      style={{ 
        backgroundColor: "rgb(255, 255, 255)", 
        color: "rgb(0, 0, 0)",
        borderColor: "rgb(229, 231, 235)",
        boxShadow: "none"
      }}
    >
      <div className="max-w-3xl mx-auto" style={{ color: "rgb(0, 0, 0)", fontFamily: "Helvetica, Arial, sans-serif" }}>
        <div
          style={{ 
            color: "rgb(0, 0, 0)",
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: "14px",
            lineHeight: "1.6"
          }}
          dangerouslySetInnerHTML={{ __html: conteudoProcessado }}
        />
      </div>
    </Card>
  );
}
