const integracoes = [
  "Google Drive",
  "Dropbox",
  "OneDrive",
  "PDF",
  "Word",
  "Excel",
];

export function Integracoes() {
  return (
    <section className="py-24 bg-linear-to-b from-accent/5 to-transparent border-t border-dashed">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex flex-col gap-8 text-center">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Integrações
            </p>
          <h2
            className="text-5xl font-bold text-foreground flex items-center justify-center gap-2"
          >
            Funciona com as ferramentas que você já usa
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {integracoes.map((integracao, index) => (
              <div
                key={index}
                className="group px-6 py-4 border border-dashed bg-card/30 hover:bg-card/60 hover:border-border/80 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{integracao}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
