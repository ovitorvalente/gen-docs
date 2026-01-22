const steps = [
  {
    number: "01",
    title: "Escolha o Modelo",
    description: "Selecione entre mais de 100 modelos de documentos profissionais.",
  },
  {
    number: "02",
    title: "Preencha os Dados",
    description: "Insira as informações necessárias em nosso formulário intuitivo.",
  },
  {
    number: "03",
    title: "IA Gera o Documento",
    description: "Nossa IA cria um documento personalizado e profissional em segundos.",
  },
  {
    number: "04",
    title: "Baixe ou Assine",
    description: "Exporte em PDF, Word ou envie para assinatura digital.",
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="py-24 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Como Funciona
          </p>
          <h2 className="text-5xl font-bold text-foreground flex items-center justify-center gap-2">
            Simples como <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">1, 2, 3, 4</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="group relative p-6 border border-dashed bg-card/30 hover:bg-card/60 hover:border-border/80 transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-xs font-bold text-primary-foreground">
                    {step.number}
                  </span>
                </div>

                <div className="pt-2">
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { value: "4-6 horas", label: "economizadas por semana" },
            { value: "2.500+", label: "empresas ativas" },
            { value: "100+", label: "modelos disponíveis" },
            { value: "99.9%", label: "de uptime" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 border border-dashed bg-card hover:bg-card/60 hover:border-border/80 transition-all duration-300 hover:-translate-y-0.5">
              <p className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

