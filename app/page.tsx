import { Hero } from "@/components/home/hero";
import { Recursos } from "@/components/home/recursos";
import { ComoFunciona } from "@/components/home/como-funciona";
import { Integracoes } from "@/components/home/integracoes";
import { Testimonials } from "@/components/home/testimonials";
import { Precos } from "@/components/home/precos";
import { CtaFinal } from "@/components/home/cta-final";
import { Footer } from "@/components/home/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Hero />
      <Recursos />
      <ComoFunciona />
      <Integracoes />
      <Testimonials />
      <Precos />
      <CtaFinal />
      <Footer />
    </div>
  );
}
