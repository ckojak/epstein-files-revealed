import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function NewtookHero() {
  return (
    <section className="border-b border-border px-5 py-8 md:px-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl rounded-2xl border border-border bg-card p-6 md:p-8">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-3xl font-bold tracking-wide md:text-4xl">NEWTOOK</h2>
            <span className="shrink-0 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Mídia &amp; Negócios</span>
          </div>
          <p className="mt-5 text-2xl font-semibold leading-tight md:text-3xl">Sua marca merece estar em evidência.</p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">Notícias, empresas, influenciadores e oportunidades em um só lugar.</p>
          <Button asChild className="mt-6 h-auto min-h-14 w-full whitespace-normal py-4 text-base font-semibold uppercase">
            <Link to="/divulgue">Anuncie sua marca</Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">Conheça • Divulgue • Conecte • Cresça</p>
        </div>
      </div>
    </section>
  );
}