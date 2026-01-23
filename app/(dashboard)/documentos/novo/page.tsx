"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { SeletorTemplate } from "@/components/features/seletor-template";
import { PreviewDocumento } from "@/components/features/preview-documento";
import {
  extrairPlaceholders,
  processarTemplate,
  formatarLabelPlaceholder,
  placeholdersFaltando,
} from "@/lib/template-processor";
import { ArrowLeft, Sparkles, Clipboard, Edit3 } from "lucide-react";
import Link from "next/link";

interface Template {
  id: string;
  titulo: string;
  conteudo: string;
  imageUrl?: string | null;
  localPadrao?: string | null;
  criadoEm: string;
}

export default function NovoDocumentoPage() {
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();
  const [passo, setPasso] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [templateSelecionado, setTemplateSelecionado] = useState<Template | null>(null);
  const [tituloDocumento, setTituloDocumento] = useState("");
  const [dadosFormulario, setDadosFormulario] = useState<Record<string, string>>({});
  const [placeholders, setPlaceholders] = useState<string[]>([]);
  
  // Colar Tudo com IA opcional
  const [textoColado, setTextoColado] = useState("");
  const [usarIA, setUsarIA] = useState(false);
  const [processando, setProcessando] = useState(false);
  const [avisos, setAvisos] = useState<string[]>([]);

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
        console.log(`[Frontend] Templates carregados: ${data.templates?.length || 0}`);
        setTemplates(data.templates || []);
      } else {
        console.error("[Frontend] Erro na resposta:", data);
        alert(data.error || "Erro ao carregar templates");
      }
    } catch (error) {
      console.error("[Frontend] Erro ao carregar templates:", error);
      alert("Erro ao carregar templates. Verifique o console.");
    } finally {
      setCarregando(false);
    }
  };

  const handleSelecionarTemplate = (template: Template) => {
    setTemplateSelecionado(template);
    const placeholdersEncontrados = extrairPlaceholders(template.conteudo);
    setPlaceholders(placeholdersEncontrados);
    
    // Inicializar campos do formulário
    const dadosIniciais: Record<string, string> = {};
    placeholdersEncontrados.forEach((p) => {
      dadosIniciais[p] = "";
    });
    setDadosFormulario(dadosIniciais);
    
    // Gerar texto modelo
    const textoModelo = placeholdersEncontrados
      .map((p) => `${formatarLabelPlaceholder(p)}: `)
      .join("\n");
    setTextoColado(textoModelo);
  };

  // Parse manual dos dados (sem IA)
  const parseManual = (texto: string): Record<string, string> => {
    const dados: Record<string, string> = {};
    const avisosList: string[] = [];
    
    // Split por linhas
    const linhas = texto.split("\n").filter((l) => l.trim());
    
    placeholders.forEach((placeholder) => {
      const labelVariations = [
        formatarLabelPlaceholder(placeholder),
        placeholder.replace(/_/g, " "),
        placeholder,
      ];
      
      let encontrado = false;
      
      for (const linha of linhas) {
        for (const label of labelVariations) {
          // Procura por "Label: Valor" ou "Label Valor"
          const regex = new RegExp(`${label}\\s*:?\\s*(.+)`, "i");
          const match = linha.match(regex);
          
          if (match && match[1]) {
            dados[placeholder] = match[1].trim();
            encontrado = true;
            break;
          }
        }
        if (encontrado) break;
      }
      
      if (!encontrado) {
        avisosList.push(`Campo "${formatarLabelPlaceholder(placeholder)}" não encontrado`);
        dados[placeholder] = "";
      }
    });
    
    setAvisos(avisosList);
    return dados;
  };

  // Processar com IA
  const processarComIA = async (texto: string) => {
    try {
      const response = await fetch("/api/ia/extrair-dados", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          textoLivre: texto,
          camposEsperados: placeholders,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setDadosFormulario(data.dados);
        setAvisos(data.avisos || []);
      } else {
        throw new Error(data.error || "Erro ao processar dados com IA");
      }
    } catch (error) {
      console.error("Erro ao processar dados:", error);
      throw error;
    }
  };

  // Função unificada de processamento
  const handleProcessarDados = async () => {
    if (!textoColado.trim()) {
      alert("Cole os dados no campo de texto");
      return;
    }

    setProcessando(true);
    setAvisos([]);

    try {
      if (usarIA) {
        await processarComIA(textoColado);
      } else {
        const dadosParsed = parseManual(textoColado);
        setDadosFormulario(dadosParsed);
      }
    } catch (error) {
      alert("Erro ao processar dados");
    } finally {
      setProcessando(false);
    }
  };

  const handleProximoPasso = () => {
    if (passo === 1 && !templateSelecionado) {
      alert("Selecione um template");
      return;
    }

    if (passo === 2) {
      const faltando = placeholdersFaltando(placeholders, dadosFormulario);
      if (faltando.length > 0) {
        alert(
          `Preencha todos os campos obrigatórios: ${faltando
            .map(formatarLabelPlaceholder)
            .join(", ")}`
        );
        return;
      }
    }

    setPasso((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
  };

  const handleVoltarPasso = () => {
    setPasso((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev));
  };

  const handleGerarDocumento = async () => {
    if (!templateSelecionado) return;

    setLoading(true);

    try {
      const response = await fetch("/api/documentos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          templateId: templateSelecionado.id,
          titulo: tituloDocumento,
          dados: dadosFormulario,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push(`/documentos/${data.documento.id}`);
      } else {
        alert(data.error || "Erro ao gerar documento");
      }
    } catch (error) {
      console.error("Erro ao gerar documento:", error);
      alert("Erro ao gerar documento");
    } finally {
      setLoading(false);
    }
  };

  const conteudoPreview = templateSelecionado
    ? processarTemplate(
        templateSelecionado.conteudo,
        dadosFormulario,
        templateSelecionado.localPadrao
      )
    : "";

  if (carregando) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin size-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <Link href="/documentos">
          <Button variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="size-4" />
            Voltar
          </Button>
        </Link>
        <h1 className="text-3xl font-bold mb-2">Novo Documento</h1>
        <p className="text-muted-foreground">
          Gere um documento a partir de um template
        </p>
      </div>

      {/* Indicador de passos */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {[1, 2, 3].map((numero) => (
          <div key={numero} className="flex items-center gap-2">
            <div
              className={`
                size-10 rounded-full flex items-center justify-center font-semibold
                ${
                  passo >= numero
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }
              `}
            >
              {numero}
            </div>
            <span
              className={
                passo >= numero ? "text-foreground" : "text-muted-foreground"
              }
            >
              {numero === 1 && "Template"}
              {numero === 2 && "Dados"}
              {numero === 3 && "Preview"}
            </span>
            {numero < 3 && (
              <div className="w-12 h-0.5 bg-muted ml-2"></div>
            )}
          </div>
        ))}
      </div>

      {/* Passo 1: Selecionar Template */}
      {passo === 1 && (
        <div className="space-y-6">
          <SeletorTemplate
            templates={templates}
            onSelect={handleSelecionarTemplate}
            templateSelecionado={templateSelecionado?.id}
          />

          <div className="flex justify-end">
            <Button
              onClick={handleProximoPasso}
              disabled={!templateSelecionado}
            >
              Próximo
            </Button>
          </div>
        </div>
      )}

      {/* Passo 2: Preencher Dados */}
      {passo === 2 && templateSelecionado && (
        <div className="space-y-6">
          <div className="border border-primary/10 rounded-lg p-4 bg-primary/5">
            <p className="text-sm text-muted-foreground">
              <strong>Título automático:</strong> O documento será salvo como "{dadosFormulario.nome || "Nome do Cliente"} - {new Date().toLocaleDateString("pt-BR")}"
            </p>
          </div>

          {/* Colar Tudo com Switch de IA */}
          <div className="border border-border rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between pb-4 border-b">
              <div className="flex items-center gap-3">
                <Clipboard className="size-5 text-primary" />
                <div>
                  <h3 className="text-lg font-semibold">Colar Tudo</h3>
                  <p className="text-sm text-muted-foreground">
                    Cole todos os dados de uma vez
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Label htmlFor="usar-ia" className="text-sm cursor-pointer">
                  {usarIA ? (
                    <span className="flex items-center gap-2">
                      <Sparkles className="size-4 text-primary" />
                      IA Ativada
                    </span>
                  ) : (
                    <span className="text-muted-foreground">IA Desativada</span>
                  )}
                </Label>
                <Switch
                  id="usar-ia"
                  checked={usarIA}
                  onCheckedChange={setUsarIA}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="textoColado">
                Dados do documento:
              </Label>
              <Textarea
                id="textoColado"
                value={textoColado}
                onChange={(e) => setTextoColado(e.target.value)}
                placeholder="Ex:
Nome: João Silva
Documento de Identidade: 12.345.678-9
Órgão expedidor: SSP/RJ
CPF: 123.456.789-00
..."
                rows={15}
                className="font-mono text-sm"
              />
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="shrink-0">💡</span>
                <div>
                  {usarIA ? (
                    <p>
                      <strong>IA Ativada:</strong> Cole os dados em qualquer formato. A IA vai extrair e organizar automaticamente.
                      <br />
                      <span className="text-yellow-600 dark:text-yellow-500">⚠️ Consome créditos da API</span>
                    </p>
                  ) : (
                    <p>
                      <strong>IA Desativada:</strong> Cole os dados no formato "Campo: Valor" (um por linha).
                      O sistema tentará identificar automaticamente.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <Button
              onClick={handleProcessarDados}
              disabled={processando || !textoColado.trim()}
              className="w-full gap-2"
            >
              {processando ? (
                <>
                  <div className="animate-spin size-4 border-2 border-white border-t-transparent rounded-full" />
                  Processando...
                </>
              ) : (
                <>
                  {usarIA ? <Sparkles className="size-4" /> : <Clipboard className="size-4" />}
                  Processar Dados
                </>
              )}
            </Button>
          </div>

          {/* Avisos */}
          {avisos.length > 0 && (
            <div className="border border-yellow-500/20 rounded-lg p-4 bg-yellow-500/5">
              <h4 className="font-semibold text-yellow-600 dark:text-yellow-500 mb-2">
                ⚠️ Avisos:
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                {avisos.map((aviso, index) => (
                  <li key={index}>• {aviso}</li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-2">
                Revise os campos preenchidos abaixo antes de continuar.
              </p>
            </div>
          )}

          {/* Preview dos dados preenchidos */}
          {Object.keys(dadosFormulario).some((k) => dadosFormulario[k]) && (
            <div className="border border-border rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-semibold">Dados Preenchidos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {placeholders.map((placeholder) => (
                  <div key={placeholder} className="space-y-1">
                    <Label className="text-sm text-muted-foreground">
                      {formatarLabelPlaceholder(placeholder)}
                    </Label>
                    <Input
                      value={dadosFormulario[placeholder] || ""}
                      onChange={(e) =>
                        setDadosFormulario({
                          ...dadosFormulario,
                          [placeholder]: e.target.value,
                        })
                      }
                      placeholder={`Digite ${formatarLabelPlaceholder(
                        placeholder
                      ).toLowerCase()}`}
                      className="font-medium"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Você pode editar manualmente qualquer campo acima antes de continuar.
              </p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={handleVoltarPasso}>
              Voltar
            </Button>
            <Button onClick={handleProximoPasso}>Próximo</Button>
          </div>
        </div>
      )}

      {/* Passo 3: Preview */}
      {passo === 3 && templateSelecionado && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Preview do Documento
            </h3>
            <PreviewDocumento
              conteudo={conteudoPreview}
              imagemUrl={templateSelecionado.imageUrl}
              titulo={tituloDocumento}
            />
          </div>

          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={handleVoltarPasso}>
              Voltar
            </Button>
            <Button onClick={handleGerarDocumento} disabled={loading}>
              {loading ? "Gerando..." : "Gerar Documento"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
