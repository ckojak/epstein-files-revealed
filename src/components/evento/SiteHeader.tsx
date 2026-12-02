import { Link, NavLink } from "react-router-dom";
import { LogIn } from "lucide-react";
import { FloatingAssistant } from "@/components/evento/FloatingAssistant";

const LINKS = [
  { rotulo: "Cursos", href: "/cursos" },
  { rotulo: "Empresas", href: "/empresas" },
  { rotulo: "Influenciadores", href: "/influencers" },
  { rotulo: "Ingressos", href: "/ingressos" },
  { rotulo: "Notícias", href: "/noticias" },
  { rotulo: "Anunciar", href: "/divulgue" },
];

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:px-8">
          <Link to="/" className="text-lg font-extrabold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
            NEW<span className="text-gradient-brand">TOOK</span>
          </Link>
          <nav aria-label="Principal" className="ml-4 hidden flex-1 items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <NavLink key={l.href} to={l.href} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm transition-colors hover:bg-secondary hover:text-foreground ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                {l.rotulo}
              </NavLink>
            ))}
          </nav>
          <Link to="/entrar" className="ml-auto inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-4 text-sm font-semibold transition-colors hover:border-primary/60 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
            <LogIn className="h-4 w-4" aria-hidden="true" />Entrar
          </Link>
        </div>
        <nav aria-label="Atalhos" className="flex gap-2 overflow-x-auto px-5 pb-3 lg:hidden">
          {LINKS.map((l) => (
            <NavLink key={l.href} to={l.href} className="shrink-0 rounded-full border border-border/70 bg-secondary/50 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur hover:text-foreground">
              {l.rotulo}
            </NavLink>
          ))}
        </nav>
      </header>
      <FloatingAssistant />
    </>
  );
}
