"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Sparkles, Lightbulb, Wand2, CheckCircle2, XCircle, Eye, RotateCw, Check } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";

interface AssistenteIAProps {
  onTemplateGerado?: (template: any) => void;
  onConteudoMelhorado?: (conteudo: string) => void;
}

export function AssistenteIA({
  onTemplateGerado,
  onConteudoMelhorado,
}: AssistenteIAProps) {
  const { token } = useAuth();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [descricao, setDescricao] = useState("");
  const [modo, setModo] = useState<"gerar" | "melhorar">("gerar");
  const [templateGerado, setTemplateGerado] = useState<any>(null);
  const [mensagem, setMensagem] = useState<{
    tipo: "sucesso" | "erro" | null;
    texto: string;
  }>({ tipo: null, texto: "" });

  const handleGerarTemplate = async () => {
    if (!descricao.trim()) {
      setMensagem({
        tipo: "erro",
        texto: "Por favor, digite uma descrição do template",
      });
      return;
    }

    setLoading(true);
    setMensagem({ tipo: null, texto: "" });
    setTemplateGerado(null);

    try {
      const response = await fetch("/api/ia/gerar-template", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ descricao }),
      });

      const data = await response.json();

      if (response.ok) {
        setTemplateGerado(data.template);
        setMensagem({
          tipo: "sucesso",
          texto: "✨ Template gerado com sucesso! Revise abaixo:",
        });
      } else {
        setMensagem({
          tipo: "erro",
          texto: data.error || "Erro ao gerar template com IA",
        });
      }
    } catch (error) {
      console.error("Erro ao gerar template:", error);
      setMensagem({
        tipo: "erro",
        texto: "Erro de conexão. Verifique sua internet e tente novamente.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAprovarTemplate = () => {
    if (templateGerado) {
      onTemplateGerado?.(templateGerado);
      setMensagem({
        tipo: "sucesso",
        texto: "✅ Template aplicado ao formulário! Você pode editá-lo antes de salvar.",
      });
      setTimeout(() => {
        setOpen(false);
        setDescricao("");
        setTemplateGerado(null);
        setMensagem({ tipo: null, texto: "" });
      }, 2000);
    }
  };

  const handleGerarNovamente = () => {
    setTemplateGerado(null);
    setMensagem({ tipo: null, texto: "" });
  };

  const handleMelhorarConteudo = async () => {
    if (!descricao.trim()) {
      setMensagem({
        tipo: "erro",
        texto: "Por favor, cole o conteúdo que deseja melhorar",
      });
      return;
    }

    setLoading(true);
    setMensagem({ tipo: null, texto: "" });

    try {
      const response = await fetch("/api/ia/melhorar-conteudo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ conteudo: descricao, tipo: "geral" }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensagem({
          tipo: "sucesso",
          texto: "✨ Conteúdo melhorado com sucesso! Aplicando...",
        });
        
        onConteudoMelhorado?.(data.conteudo);
        
        setTimeout(() => {
          setOpen(false);
          setDescricao("");
          setMensagem({ tipo: null, texto: "" });
        }, 2000);
      } else {
        setMensagem({
          tipo: "erro",
          texto: data.error || "Erro ao melhorar conteúdo com IA",
        });
      }
    } catch (error) {
      console.error("Erro ao melhorar conteúdo:", error);
      setMensagem({
        tipo: "erro",
        texto: "Erro de conexão. Verifique sua internet e tente novamente.",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetModal = () => {
    setOpen(false);
    setDescricao("");
    setTemplateGerado(null);
    setMensagem({ tipo: null, texto: "" });
  };

  return (
    <Dialog open={open} onOpenChange={(newOpen) => {
      if (!newOpen) resetModal();
      else setOpen(newOpen);
    }}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Sparkles className="size-4" />
          Assistente IA
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            Assistente IA - Google Gemini
          </DialogTitle>
          <DialogDescription>
            Use IA para criar templates ou melhorar seu conteúdo
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Modo: Gerar ou Melhorar */}
          {!templateGerado && (
            <div className="flex gap-2">
              <Button
                variant={modo === "gerar" ? "default" : "outline"}
                onClick={() => setModo("gerar")}
                className="flex-1 gap-2"
              >
                <Wand2 className="size-4" />
                Gerar Template
              </Button>
              <Button
                variant={modo === "melhorar" ? "default" : "outline"}
                onClick={() => setModo("melhorar")}
                className="flex-1 gap-2"
              >
                <Lightbulb className="size-4" />
                Melhorar Conteúdo
              </Button>
            </div>
          )}

          {/* Preview do Template Gerado */}
          {templateGerado && (
            <Card className="p-4 space-y-4 border-primary/20">
              <div className="flex items-center gap-2 text-primary">
                <Eye className="size-5" />
                <h3 className="font-semibold">Preview do Template Gerado</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Título:</label>
                  <p className="text-lg font-semibold mt-1">{templateGerado.titulo}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Conteúdo:</label>
                  <div 
                    className="mt-1 p-3 bg-muted/30 rounded-md border max-h-[300px] overflow-y-auto prose prose-sm dark:prose-invert"
                    dangerouslySetInnerHTML={{ __html: templateGerado.conteudo }}
                  />
                </div>

                {templateGerado.campos && templateGerado.campos.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Campos Detectados ({templateGerado.campos.length}):
                    </label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {templateGerado.campos.map((campo: string, index: number) => (
                        <span 
                          key={index}
                          className="px-2 py-1 text-xs bg-primary/10 text-primary rounded border border-primary/20"
                        >
                          {`{{${campo}}}`}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Ações do Preview */}
              <div className="flex gap-2 pt-4 border-t">
                <Button
                  onClick={handleAprovarTemplate}
                  className="flex-1 gap-2"
                >
                  <Check className="size-4" />
                  Aprovar e Usar
                </Button>
                <Button
                  onClick={handleGerarNovamente}
                  variant="outline"
                  className="gap-2"
                >
                  <RotateCw className="size-4" />
                  Gerar Outro
                </Button>
                <Button
                  onClick={resetModal}
                  variant="ghost"
                >
                  Cancelar
                </Button>
              </div>
            </Card>
          )}

          {/* Formulário de Entrada */}
          {!templateGerado && (
            <>
              {modo === "gerar" ? (
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Descreva o documento que deseja criar:
                  </label>
                  <Textarea
                    value={descricao}
                    onChange={(e) => {
                      setDescricao(e.target.value);
                      setMensagem({ tipo: null, texto: "" });
                    }}
                    placeholder="Ex: Uma declaração de residência para fins de contratação de serviços, com campos para nome completo, endereço e assinatura"
                    rows={6}
                    disabled={loading}
                  />
                  <p className="text-xs text-muted-foreground">
                    Seja específico sobre o tipo de documento, campos necessários e
                    finalidade
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Cole o conteúdo para melhorar:
                  </label>
                  <Textarea
                    value={descricao}
                    onChange={(e) => {
                      setDescricao(e.target.value);
                      setMensagem({ tipo: null, texto: "" });
                    }}
                    placeholder="Cole o texto que deseja melhorar..."
                    rows={8}
                    disabled={loading}
                  />
                  <p className="text-xs text-muted-foreground">
                    A IA irá reformular com linguagem mais formal e profissional
                  </p>
                </div>
              )}
            </>
          )}

          {/* Mensagem de feedback */}
          {mensagem.tipo && (
            <div
              className={`flex items-center gap-2 p-3 rounded-lg ${
                mensagem.tipo === "sucesso"
                  ? "bg-green-500/10 text-green-500 border border-green-500/20"
                  : "bg-red-500/10 text-red-500 border border-red-500/20"
              }`}
            >
              {mensagem.tipo === "sucesso" ? (
                <CheckCircle2 className="size-5 shrink-0" />
              ) : (
                <XCircle className="size-5 shrink-0" />
              )}
              <p className="text-sm">{mensagem.texto}</p>
            </div>
          )}

          {/* Botões de Ação */}
          {!templateGerado && (
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={resetModal}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button
                onClick={
                  modo === "gerar" ? handleGerarTemplate : handleMelhorarConteudo
                }
                disabled={loading || !descricao.trim()}
              >
                {loading ? (
                  <>
                    <div className="animate-spin size-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                    Processando com IA...
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4 mr-2" />
                    {modo === "gerar" ? "Gerar Template" : "Melhorar Conteúdo"}
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
