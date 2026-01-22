import { FileText, Zap, Shield, Users, RefreshCcw, Download } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Geração Instantânea",
    description: "Crie documentos completos em segundos com nossa IA avançada.",
  },
  {
    icon: FileText,
    title: "+100 Modelos",
    description: "Contratos, declarações, procurações e muito mais prontos para uso.",
  },
  {
    icon: Shield,
    title: "Conformidade Legal",
    description: "Documentos revisados e atualizados conforme a legislação brasileira.",
  },
  {
    icon: Users,
    title: "Colaboração",
    description: "Trabalhe com sua equipe em tempo real. Compartilhe e aprove juntos.",
  },
  {
    icon: RefreshCcw,
    title: "Atualizações Automáticas",
    description: "Quando a lei muda, seus modelos são atualizados automaticamente.",
  },
  {
    icon: Download,
    title: "Exportação Flexível",
    description: "Exporte em PDF, Word ou envie para assinatura digital.",
  },
];

export function Recursos() {
  return (
    <section id="recursos" className="py-24 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Recursos
          </p>
          <h2 className="text-4xl font-bold text-foreground mb-4 flex items-center justify-center gap-2">
            Tudo que você precisa para
            <br />
            <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">automatizar documentos</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 border border-dashed bg-card/30 hover:bg-card/60 hover:border-border/80 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <feature.icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}