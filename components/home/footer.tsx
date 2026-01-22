import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Logo } from "../system/logo";

export function Footer() {
  const anoAtual = new Date().getFullYear();

  const links = {
    recursos: [
      { nome: "Preços", href: "#" },
      { nome: "Insights", href: "#" },
      { nome: "Documentos", href: "#" },
    ],
    produto: [
      { nome: "Recursos", href: "#" },
      { nome: "Integrações", href: "#" },
      { nome: "API", href: "#" },
    ],
    empresa: [
      { nome: "Sobre", href: "#" },
      { nome: "Blog", href: "#" },
      { nome: "Contato", href: "#" },
    ],
    recursosLinks: [
      { nome: "Privacidade", href: "#" },
      { nome: "Termos", href: "#" },
      { nome: "Suporte", href: "#" },
    ],
  };

  return (
    <footer className="bg-accent/10 w-full max-w-7xl mx-auto mb-20 border border-dashed border-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          <div>
            <Logo />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Gerador inteligente de declarações e documentos profissionais.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium text-foreground">Recursos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {links.recursos.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {link.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium text-foreground">Produto</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {links.produto.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {link.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium text-foreground">Empresa</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {links.empresa.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {link.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-dashed border-secondary/50 py-6">
          <div className="text-sm text-muted-foreground">
            © {anoAtual} <strong className="text-foreground">Gen Docs</strong>. Todos os direitos reservados.
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            {links.recursosLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="hover:text-foreground transition-colors"
              >
                {link.nome}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
