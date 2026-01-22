import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaFinal() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/2 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col gap-4 mx-auto text-center">
          <h2 className="text-5xl font-bold text-foreground flex items-center justify-center gap-2">
            Pronto para transformar sua
            <br />
            <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">gestão documental?</span>
          </h2>

          <p className="text-base text-muted-foreground mb-10 mx-auto">
            Junte-se a mais de 2.500 empresas que já economizam tempo e dinheiro 
            com o <strong className="text-foreground">Gen Docs</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="default" size="lg">
              Criar Conta Gratuita
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg">
              Agendar Demonstração
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            14 dias grátis · Cancele quando quiser
          </p>
        </div>
      </div>
    </section>
  );
}