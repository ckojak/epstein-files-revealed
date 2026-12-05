import { SiteHeader } from "@/components/evento/SiteHeader";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock, GraduationCap, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AD_CONTACT_URL } from "@/config/site";
import { PLANOS } from "@/config/evento";
import { CATEGORIAS, CURSOS, formatarHoras, totalAulas, type Categoria } from "@/data/cursos";

const wa = (texto: string) => `${AD_CONTACT_URL}${encodeURIComponent(texto)}`;

// Cursos com aulas, simulados e prova já escritos no SkillLink.
// Para marcar outro curso como pronto, adicione o slug aqui.
const PRONTOS = new Set<string>(["afiliado-mercado-livre"]);
const SOB_CONSULTA = new Set<string>(["energia-solar", "eletricista", "nr-10", "ar-condicionado"]);

const FILTROS: (Categoria | "Todos")[] = ["Todos", ...CATEGORIAS];

const Cursos = () => {
  const [categoria, setCategoria] = useState<Categoria | "Todos">("Todos");
  const lista = categoria === "Todos" ? CURSOS : CURSOS.filter((c) => c.categoria === categoria);
  const vip = PLANOS.find((p) => p.produto === "vip");

  useEffect(() => {
    const anterior = document.title;
    document.title = "Cursos e Mentorias | TV Oculta";
    return () => {
      document.title = anterior;
    };
  }, []);

  return (
    <div className="event-theme min-h-screen bg-background text-foreground">
      <SiteHeader />
      <header className="border-b border-border/60 px-5 py-3 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Voltar ao início</Link>
          </Button>
          <span className="flex items-center gap-2 text-xs font-semibold"><GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />TV Oculta</span>
        </div>
      </header>

      <main>
        <section className="border-b border-border px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-xs font-semibold uppercase text-primary">Conhecimento e desenvolvimento profissional</p>
            <h1 className="event-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">Cursos e Mentorias</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-foreground/85">Cursos práticos para vender online, divulgar, organizar o escritório e dar o próximo passo na carreira.</p>
            <p className="mt-4 text-sm text-muted-foreground">{CURSOS.length} cursos no catálogo · {CATEGORIAS.length} áreas</p>
          </div>
        </section>

        <section className="px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Catálogo</p>
            <h2 className="event-heading text-3xl md:text-4xl">Escolha seu curso.</h2>

            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
              {FILTROS.map((f) => (
                <Button key={f} type="button" size="sm" variant={categoria === f ? "default" : "outline"} aria-pressed={categoria === f} onClick={() => setCategoria(f)}>{f}</Button>
              ))}
            </div>

            <div className="mt-8 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lista.map((curso) => {
                const pronto = PRONTOS.has(curso.slug);
                const consulta = SOB_CONSULTA.has(curso.slug);
                return (
                  <article key={curso.slug} className="flex min-w-0 flex-col rounded-2xl border border-foreground/10 bg-card/70 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-primary">{curso.categoria}</span>
                      <span className={`rounded-full border px-3 py-1 text-xs ${pronto || consulta ? "border-primary/60 text-primary" : "border-border text-muted-foreground"}`}>{consulta ? "Consulte a turma" : pronto ? "Conteúdo pronto" : "Em preparação"}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold">{curso.titulo}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{curso.descricao}</p>
                    <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{formatarHoras(curso.cargaHoraria)} (estimado)</span>
                      <span>{curso.modulos.length} módulos · {totalAulas(curso)} aulas</span>
                      <span>{curso.nivel}</span>
                    </p>
                    <details className="mt-4 border-t border-border pt-4">
                      <summary className="cursor-pointer text-sm text-primary">Ver conteúdo do curso</summary>
                      <ol className="mt-3 space-y-3">
                        {curso.modulos.map((modulo, i) => (
                          <li key={i}>
                            <p className="text-sm font-medium">Módulo {i + 1}: {modulo.titulo}</p>
                            <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
                              {modulo.aulas.map((aula, j) => <li key={j}>{aula}</li>)}
                            </ul>
                          </li>
                        ))}
                      </ol>
                    </details>
                    <div className="mt-auto pt-6">
                      <Button asChild variant={pronto || consulta ? "default" : "outline"} className="h-auto min-h-12 w-full whitespace-normal py-3">
                        <a href={wa(pronto || consulta ? `Quero o curso "${curso.titulo}" da TV Oculta.` : `Quero ser avisado quando o curso "${curso.titulo}" estiver disponível.`)} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />{consulta ? "Consultar pelo WhatsApp" : pronto ? "Quero este curso" : "Quero ser avisado"}</a>
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Mentorias</p>
            <h2 className="event-heading text-3xl md:text-4xl">Orientação para o seu negócio.</h2>
            <article className="mt-8 max-w-2xl rounded-lg border border-primary/60 bg-card p-6 md:p-8">
              <BookOpen className="mb-5 h-7 w-7 text-primary" aria-hidden="true" />
              <h3 className="text-xl font-semibold">{vip?.nome ?? "VIP Mentoria"}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">Mentoria coletiva exclusiva com profissional do mercado digital e orientação para estruturar uma ideia de negócio. A mentoria é coletiva, não individual. Vagas limitadas.</p>
              <Button asChild className="mt-6 h-auto min-h-12 w-full max-w-xs py-3">
                <a href="/#modulos">Ver módulos do evento</a>
              </Button>
            </article>
          </div>
        </section>

        <section className="px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:gap-8">
            <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="mb-3 text-lg font-semibold">Regras claras</h2>
              <p className="max-w-4xl text-sm leading-7 text-muted-foreground">Regras, taxas e prazos de plataformas como Mercado Livre, Shopee e TikTok Shop mudam. Confira sempre a página oficial. Os cursos não garantem aprovação em programas, vendas ou resultados.</p>
            </div>
          </div>
        </section>
      </main>

      <div className="px-5 py-5 text-center text-sm"><Link to="/termos" className="text-primary underline">Termos de Serviço</Link></div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios</footer>
    </div>
  );
};

export default Cursos;
