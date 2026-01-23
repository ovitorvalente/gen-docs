"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface Template {
  id: string;
  titulo: string;
  conteudo: string;
  imageUrl?: string | null;
  criadoEm: string;
}

interface SeletorTemplateProps {
  templates: Template[];
  onSelect: (template: Template) => void;
  templateSelecionado?: string;
}

export function SeletorTemplate({
  templates,
  onSelect,
  templateSelecionado,
}: SeletorTemplateProps) {
  if (templates.length === 0) {
    return (
      <Card className="p-8 text-center">
        <FileText className="size-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">
          Nenhum template disponível
        </h3>
        <p className="text-muted-foreground">
          Crie seu primeiro template para começar a gerar documentos.
        </p>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {templates.map((template) => (
        <Card
          key={template.id}
          className={`cursor-pointer transition-all hover:shadow-lg ${
            templateSelecionado === template.id
              ? "ring-2 ring-primary"
              : ""
          }`}
          onClick={() => onSelect(template)}
        >
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="size-5" />
              {template.titulo}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {template.imageUrl && (
              <div className="mb-4">
                <img
                  src={template.imageUrl}
                  alt={template.titulo}
                  className="w-full h-24 object-cover rounded border border-border"
                />
              </div>
            )}
            <p className="text-sm text-muted-foreground line-clamp-3">
              {template.conteudo.replace(/<[^>]*>/g, "").substring(0, 150)}...
            </p>
            <Button
              variant={
                templateSelecionado === template.id ? "default" : "outline"
              }
              className="w-full mt-4"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(template);
              }}
            >
              {templateSelecionado === template.id
                ? "Selecionado"
                : "Selecionar"}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
