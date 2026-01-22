"use client";

import { useEffect, useState, useRef } from "react";
import { Quote } from "lucide-react";
import { depoimentos } from "@/data/depoimentos";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function BannerAuth() {
  const [depoimentoAtual, setDepoimentoAtual] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervaloRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  const duracao = 5000; // 5 segundos

  useEffect(() => {
    if (isPaused) return;

    // Reset progresso
    setProgress(0);

    // Barra de progresso
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + (100 / (duracao / 50)); // Atualiza a cada 50ms
      });
    }, 50);

    progressRef.current = progressInterval;

    // Troca de depoimento
    intervaloRef.current = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setDepoimentoAtual((prev) => (prev + 1) % depoimentos.length);
        setFadeOut(false);
      }, 400);
    }, duracao);

    return () => {
      if (intervaloRef.current) clearTimeout(intervaloRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [depoimentoAtual, isPaused]);

  const depoimento = depoimentos[depoimentoAtual];
  const iniciais = depoimento.autor
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const irParaDepoimento = (index: number) => {
    if (index === depoimentoAtual) return;
    
    setFadeOut(true);
    setIsPaused(true);
    setTimeout(() => {
      setDepoimentoAtual(index);
      setFadeOut(false);
      setIsPaused(false);
    }, 400);
  };

  return (
    <div
      className="bg-accent/20 border border-dashed flex items-center justify-center p-8 md:p-12 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 size-96 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 size-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        
        {/* Grid pattern sutil */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px',
            color: 'currentColor'
          }}
        />
      </div>

      <div className="relative z-10 max-w-lg mx-auto text-center w-full">
        <div
          className={`transition-all duration-500 ${
            fadeOut
              ? "opacity-0 translate-y-4"
              : "opacity-100 translate-y-0"
          }`}
        >
          {/* Ícone de aspas */}
          <div className="mb-8 inline-flex items-center justify-center rounded-full bg-muted/50 p-3 border border-border group">
            <Quote className="size-5 text-foreground group-hover:scale-110 transition-transform" />
          </div>

          {/* Depoimento */}
          <blockquote className="text-lg md:text-xl font-light text-foreground mb-10 leading-relaxed px-4">
            "{depoimento.texto}"
          </blockquote>

          {/* Autor com Avatar */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <Avatar className="size-10 border border-border">
                <AvatarFallback className="bg-muted text-foreground text-sm font-medium">
                  {iniciais}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <div className="text-base font-medium text-foreground">
                  {depoimento.autor}
                </div>
                <div className="text-sm text-muted-foreground">
                  {depoimento.cargo}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Indicadores de depoimentos */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {depoimentos.map((_, index) => (
            <button
              key={index}
              onClick={() => irParaDepoimento(index)}
              className={`h-1.5 rounded-full transition-all duration-300 relative group ${
                index === depoimentoAtual
                  ? "w-8 bg-foreground"
                  : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50 hover:w-6"
              }`}
              aria-label={`Ir para depoimento ${index + 1}`}
            >
              {/* Barra de progresso no indicador ativo */}
              {index === depoimentoAtual && !isPaused && (
                <div
                  className="absolute inset-0 bg-foreground/50 rounded-full origin-left"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Contador de depoimentos */}
        <div className="mt-6 text-xs text-muted-foreground">
          {depoimentoAtual + 1} / {depoimentos.length}
        </div>
      </div>
    </div>
  );
}
