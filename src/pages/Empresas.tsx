import { SiteHeader } from "@/components/evento/SiteHeader";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Building2, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEventPublic } from "@/hooks/useEventPublic";
import { contactUrl } from "@/config/modulos";

type Filtro = "todas" | "foto" | "video";

const FILTROS: { id: Filtro; rotulo: string }[] = [
  { id: "todas", rotulo: "Todas" },
  { id: "foto", rotulo: "Só fotos" },
  { id: "video", rotulo: "Só vídeos" },
];

const Empresas = () => {
  const { data, isLoading } = useEventPublic();
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const ads = data?.ads ?? [];
  const lista = ads.filter((ad) => (filtro === "todas" ? true : filtro === "video" ? ad.plano === "premium" : ad.plano === "basico"));

  useEffect(() => {
    const anterior = document.title;
    document.title = "Empresas em destaque | TV Oculta";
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
          <span className="flex items-center gap-2 text-xs font-semibold"><Building2 className="h-4 w-4 text-primary" aria-hidden="true" />TV Oculta</span>
        </div>
      </header>

      <main>
        <section className="border-b border-border px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h1 className="event-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">Empresas em destaque</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-foreground/85">Marcas e serviços anunciados na TV Oculta. Sua empresa também pode estar aqui.</p>
            <div className="mt-8 max-w-sm">
              <Button asChild className="h-auto min-h-12 w-full whitespace-normal py-3">
                <a href={contactUrl("Quero divulgar minha empresa na TV Oculta.")} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />Quero divulgar minha empresa</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de anúncio">
              {FILTROS.map((f) => (
                <Button key={f.id} type="button" size="sm" variant={filtro === f.id ? "default" : "outline"} aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}>{f.rotulo}</Button>
              ))}
            </div>

            {lista.length > 0 ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {lista.map((ad) => (
                  <a key={ad.id} href={ad.url} target="_blank" rel="noopener noreferrer" className="block min-w-0 rounded-2xl border border-foreground/10 bg-card/70 p-4 transition-colors hover:border-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
                    {ad.plano === "premium" ? (
                      <video src={ad.media} muted autoPlay loop playsInline aria-label={ad.empresa} className="aspect-square w-full rounded-lg bg-secondary object-cover" />
                    ) : (
                      <img src={ad.media} alt={ad.empresa} loading="lazy" className="aspect-video w-full rounded-lg bg-secondary object-contain" />
                    )}
                    <p className="mt-4 flex items-center justify-between gap-2 text-lg font-semibold"><span className="min-w-0 break-words">{ad.empresa}</span><ArrowUpRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /></p>
                    <p className="mt-1 text-xs text-muted-foreground">Publicidade</p>
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-8 rounded-2xl border border-foreground/10 bg-card/70 p-6 text-sm leading-7 text-muted-foreground">
                {isLoading
                  ? "Carregando empresas…"
                  : filtro === "todas"
                    ? "As primeiras empresas aprovadas aparecem aqui. Quer ser uma delas? Fale com a nossa equipe."
                    : "Nenhuma empresa neste formato por enquanto. Veja todas ou fale com a nossa equipe para anunciar."}
              </p>
            )}
          </div>
        </section>

        <section className="border-t border-border px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:gap-8">
            <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="mb-3 text-lg font-semibold">Regras claras</h2>
              <p className="max-w-4xl text-sm leading-7 text-muted-foreground">Todo anúncio passa por aprovação da equipe antes de ser publicado. Não há garantia de alcance, vendas ou resultado.</p>
            </div>
          </div>
        </section>
      </main>

      <div className="px-5 py-5 text-center text-sm"><Link to="/termos" className="text-primary underline">Termos de Serviço</Link></div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios</footer>
    </div>
  );
};

export default Empresas;
