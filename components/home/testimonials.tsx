const testimonials = [
  {
    name: "Carlos Eduardo",
    role: "CEO, TechStart",
    content: "O Gen Docs revolucionou nossa gestão documental. Reduzimos em 80% o tempo gasto com contratos.",
    avatar: "CE",
  },
  {
    name: "Ana Paula Santos",
    role: "Advogada Corporativa",
    content: "Finalmente uma ferramenta que entende as necessidades legais brasileiras. Os documentos são impecáveis.",
    avatar: "AP",
  },
  {
    name: "Roberto Mendes",
    role: "Contador, ContaMais",
    content: "Meus clientes adoram a agilidade. Declarações que levavam horas agora ficam prontas em minutos.",
    avatar: "RM",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 relative border-t border-dashed border-secondary/50">

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Depoimentos
          </p>
          <h2 className="text-5xl font-bold text-foreground flex items-center justify-center gap-2">
            O que nossos <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">clientes dizem</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 border border-dashed bg-card/30 hover:bg-card/60 hover:border-border/80 transition-all duration-300 hover:-translate-y-0.5"
            >
              {/* Quote */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                  <span className="text-xs font-medium text-muted-foreground">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}