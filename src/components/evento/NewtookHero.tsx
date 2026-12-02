import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NewtookHero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 px-5 py-20 md:px-8 md:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[-12rem] h-[32rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-from)/0.28),transparent)]" />
        <div className="absolute right-[-10rem] top-20 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-to)/0.22),transparent)]" />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />Mídia &amp; Negócios
        </span>
        <h1 className="event-heading mt-6 max-w-4xl text-5xl sm:text-6xl md:text-7xl">
          Sua marca merece <span className="text-gradient-brand">estar em evidência.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Notícias, empresas, influenciadores, cursos e oportunidades em um só lugar.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-14 rounded-xl px-7 text-base font-semibold shadow-brand">
            <Link to="/divulgue">Anunciar minha marca<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 rounded-xl border-border bg-secondary/40 px-7 text-base font-semibold backdrop-blur hover:bg-secondary">
            <Link to="/cursos"><GraduationCap className="h-5 w-5" aria-hidden="true" />Ver cursos</Link>
          </Button>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">Conheça • Divulgue • Conecte • Cresça</p>
      </div>
    </section>
  );
}
