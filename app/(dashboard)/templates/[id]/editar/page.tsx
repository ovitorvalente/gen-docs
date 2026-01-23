"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EditorRico } from "@/components/features/editor-rico";
import { UploadImagem } from "@/components/features/upload-imagem";
import { ArrowLeft, Upload, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function EditarTemplatePage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();
  const params = useParams();
  const templateId = params.id as string;
  
  const [loading, setLoading] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [modoImagem, setModoImagem] = useState<"upload" | "url">("upload");
  const [formData, setFormData] = useState({
    titulo: "",
    conteudo: "",
    rules: "",
    imageUrl: "",
  });

  // Detectar modo baseado na URL (se começar com http, é URL externa)
  const detectarModo = (url: string): "upload" | "url" => {
    if (!url) return "upload";
    return url.startsWith("http://") || url.startsWith("https://") ? "url" : "upload";
  };

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    carregarTemplate();
  }, [isAuthenticated, router, templateId]);

  const carregarTemplate = async () => {
    try {
      const response = await fetch(`/api/templates/${templateId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        const novoFormData = {
          titulo: data.template.titulo,
          conteudo: data.template.conteudo,
          rules: data.template.rules || "",
          imageUrl: data.template.imageUrl || "",
        };
        setFormData(novoFormData);
        if (novoFormData.imageUrl) {
          setModoImagem(detectarModo(novoFormData.imageUrl));
        }
      } else {
        alert("Template não encontrado");
        router.push("/templates");
      }
    } catch (error) {
      console.error("Erro ao carregar template:", error);
      alert("Erro ao carregar template");
      router.push("/templates");
    } finally {
      setCarregando(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/templates/${templateId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          imageUrl: formData.imageUrl || null,
          rules: formData.rules || null,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push("/templates");
      } else {
        alert(data.error || "Erro ao atualizar template");
      }
    } catch (error) {
      console.error("Erro ao atualizar template:", error);
      alert("Erro ao atualizar template");
    } finally {
      setLoading(false);
    }
  };

  if (carregando) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin size-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link href="/templates">
          <Button variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="size-4" />
            Voltar
          </Button>
        </Link>
        <h1 className="text-3xl font-bold mb-2">Editar Template</h1>
        <p className="text-muted-foreground">
          Atualize as informações do template
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="titulo">Título do Template*</Label>
          <Input
            id="titulo"
            value={formData.titulo}
            onChange={(e) =>
              setFormData({ ...formData, titulo: e.target.value })
            }
            placeholder="Ex: Declaração de Residência"
            required
          />
        </div>

        <div className="space-y-2">
          <Label>Imagem de Cabeçalho (opcional)</Label>
          <Tabs value={modoImagem} onValueChange={(v) => setModoImagem(v as "upload" | "url")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="upload" className="gap-2">
                <Upload className="size-4" />
                Upload
              </TabsTrigger>
              <TabsTrigger value="url" className="gap-2">
                <LinkIcon className="size-4" />
                URL
              </TabsTrigger>
            </TabsList>
            <TabsContent value="upload" className="mt-4">
              <UploadImagem
                onUpload={(url) => setFormData({ ...formData, imageUrl: url })}
                imagemAtual={formData.imageUrl}
                token={token || ""}
              />
            </TabsContent>
            <TabsContent value="url" className="mt-4">
              <Input
                id="imageUrl"
                type="url"
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
                placeholder="https://exemplo.com/imagem.png"
              />
              {formData.imageUrl && (
                <div className="mt-2">
                  <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                  <div className="border rounded-lg p-2 bg-muted/30">
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className="max-h-32 mx-auto object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-2">
                Cole a URL completa da imagem que será usada no cabeçalho do documento
              </p>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-2">
          <Label>Conteúdo do Template*</Label>
          <EditorRico
            conteudo={formData.conteudo}
            onChange={(html) => setFormData({ ...formData, conteudo: html })}
            placeholder="Digite o conteúdo do template. Use {{nome_do_campo}} para criar campos dinâmicos."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="rules">
            Regras e Instruções (opcional)
          </Label>
          <Textarea
            id="rules"
            value={formData.rules}
            onChange={(e) =>
              setFormData({ ...formData, rules: e.target.value })
            }
            placeholder="Descreva as regras ou instruções para uso deste template..."
            rows={5}
          />
        </div>

        <div className="flex items-center gap-4">
          <Button type="submit" disabled={loading}>
            {loading ? "Salvando..." : "Salvar Alterações"}
          </Button>
          <Link href="/templates">
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
