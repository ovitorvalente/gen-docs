import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "R$ 9,90",
    period: "/mês",
    description: "Para profissionais autônomos",
    features: [
      "50 documentos por mês",
      "10 modelos básicos",
      "Exportação em PDF",
      "Suporte por email",
    ],
    cta: "Teste Grátis 14 Dias",
    popular: false,
  },
  {
    name: "Profissional",
    price: "R$ 97,90",
    period: "/mês",
    description: "Para pequenas empresas",
    features: [
      "Documentos ilimitados",
      "+100 modelos premium",
      "Exportação PDF e Word",
      "Assinatura digital",
      "Colaboração em equipe",
      "Suporte prioritário",
    ],
    cta: "Assinar Agora",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    description: "Para grandes empresas",
    features: [
      "Tudo do Profissional",
      "Modelos personalizados",
      "API de integração",
      "SSO e segurança avançada",
      "Gerente dedicado",
      "SLA garantido",
    ],
    cta: "Falar com Vendas",
    popular: false,
  },
];

export function Precos() {
  return (
    <section id="precos" className="py-24 md:py-32 relative border-t border-dashed border-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Preços
          </p>
          <h2 className="text-5xl font-bold text-foreground flex items-center justify-center gap-2">
            Planos que <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">cabem no seu bolso</span>
          </h2>
          <p className="text-sm text-muted-foreground">
            Sem surpresas, sem taxas escondidas.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`flex flex-col justify-between group relative p-6 transition-all duration-300 ${
                plan.popular
                  ? "border border-primary/50 bg-card/60 glow-effect"
                  : "border border-dashed bg-card/30 hover:bg-card/60 hover:border-border/80 transition-all duration-300 hover:-translate-y-0.5"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    Mais Popular
                  </span>
                </div>
              )}

              {/* Plan Details */}
              <div className="text-center mb-6 pt-2">
                <h3 className="text-base font-semibold text-foreground mb-1">
                  {plan.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="size-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={plan.popular ? "default" : "outline"}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}