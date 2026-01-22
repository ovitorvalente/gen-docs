import { Button } from "@/components/ui/button";
import { ArrowRight, FileTextIcon } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 size-[600px] bg-primary/2 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/2 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
        
        {/* Grid pattern - Quadriculado */}
        <div 
          className="absolute inset-0 opacity-1"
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

      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-dashed bg-card/50 text-xs text-muted-foreground mb-8 animate-fade-in">
            <span className="size-1.5 aspect-square rounded-full bg-emerald-500" />
            <span>Novo: Com inteligência artificial</span>
          </div>

          {/* Headline */}
          <h1 className="flex items-center justify-center gap-2 text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-center">
            <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">Documentos</span>
            <span className="text-foreground">Inteligentes</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Automatize a criação de contratos, declarações e documentos empresariais. 
            Economize horas de trabalho com nossa plataforma alimentada por IA.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Button variant="default" size="lg">
              Começar Gratuitamente
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="outline" size="lg">
              Ver Demonstração
            </Button>
          </div>

          {/* Social Proof */}
          <div className="mt-16 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <p className="text-xs text-muted-foreground mb-6">
              Mais de 2.500+ empresas já confiam no <strong className="text-foreground">Gen Docs</strong>
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
              {["TechCorp", "FinanceIA", "LegalPro", "DocuBrasil", "ContaMax"].map((company, i) => (
                <span key={i} className="text-sm font-medium text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
        <WindowPreview />
      </div>
    </section>
  );
}

const WindowPreview = () => {
  return (
    <div className="mt-20 max-w-5xl mx-auto hover:scale-105 transition-all duration-300">
          <div className="border border-dashed bg-card/50 overflow-hidden glow-effect">
            {/* Window Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <div className="flex gap-1.5">
                <div className="size-2.5 rounded-full bg-muted-foreground/20" />
                <div className="size-2.5 rounded-full bg-muted-foreground/20" />
                <div className="size-2.5 rounded-full bg-muted-foreground/20" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-3 py-1 rounded-md bg-accent text-xs text-muted-foreground">
                  gendocs.app/dashboard
                </div>
              </div>
              <div className="w-16" />
            </div>

            {/* Window Content */}
            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-3 gap-4">
                {/* Sidebar */}
                <div className="space-y-2">
                  <div className="h-8 bg-accent rounded-lg w-full" />
                  <div className="h-8 bg-accent/50 rounded-lg w-3/4" />
                  <div className="h-8 bg-accent/50 rounded-lg w-5/6" />
                  <div className="h-8 bg-accent/50 rounded-lg w-2/3" />
                </div>
                
                {/* Main Content */}
                <div className="md:col-span-2 space-y-4">
                  <div className="flex gap-2">
                    <div className="h-10 bg-primary rounded-lg w-32" />
                    <div className="h-10 bg-accent rounded-lg w-24" />
                  </div>
                  <div className="h-40 bg-linear-to-br from-accent to-accent/30 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <FileTextIcon className="size-5 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">Seu documento será gerado aqui</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 bg-accent rounded w-full" />
                    <div className="h-8 bg-accent rounded w-full" />
                    <div className="h-8 bg-accent rounded w-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  )
}