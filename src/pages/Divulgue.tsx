import { SiteHeader } from "@/components/evento/SiteHeader";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PromotionSections, PublishedAds, SponsorCards, SponsorsSection } from "@/components/evento/PromotionSections";
import { SPONSORS } from "@/config/sponsors";
import { useEventPublic } from "@/hooks/useEventPublic";

const Divulgue = () => {
  const { data } = useEventPublic();

  useEffect(() => {
    const anterior = document.title;
    document.title = "Divulgue com a TV Oculta";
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
          <span className="flex items-center gap-2 text-xs font-semibold"><Megaphone className="h-4 w-4 text-primary" aria-hidden="true" />TV Oculta</span>
        </div>
      </header>

      <main>
        <PublishedAds items={data?.ads ?? []} position="hero" />

        <section className="px-5 pb-2 pt-12 md:px-8 md:pt-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Mídia &amp; Negócios</p>
            <h1 className="event-heading text-4xl leading-tight sm:text-5xl">Divulgue com a TV Oculta</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              Anúncios, patrocínio e participação como palestrante, tudo em um só lugar.
            </p>
          </div>
        </section>

        <PromotionSections />

        <section className="border-t border-border px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Conexões que somam</p>
            <h2 className="event-heading text-3xl md:text-4xl">Páginas parceiras</h2>
            <SponsorCards items={SPONSORS.filter((s) => s.official)} />
          </div>
        </section>

        <section className="border-t border-border px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase text-primary">Histórias &amp; negócios</p>
              <h2 className="event-heading text-3xl leading-tight md:text-4xl">
                Vitrine de Empreendedores
                <br />
                <span className="text-primary">Central Notícias</span>
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-7 text-muted-foreground">
              <p>
                Participantes podem enviar um vídeo curto apresentando sua história, empresa, produto ou serviço. A equipe da Central Notícias seleciona conforme critério editorial.
              </p>
              <p className="border-l-2 border-primary pl-5 text-foreground">
                A participação não significa publicação automática nem alcance garantido. Depende de autorização por escrito, seleção editorial e disponibilidade da página.
              </p>
              <p>O Módulo 3 tem prioridade na análise, o que não garante publicação.</p>
            </div>
          </div>
        </section>

        <SponsorsSection items={data?.sponsors ?? []} />
        <PublishedAds items={data?.ads ?? []} position="footer" />
      </main>

      <div className="px-5 py-5 text-center text-sm"><Link to="/termos" className="text-primary underline">Termos de Serviço</Link></div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios</footer>
    </div>
  );
};

export default Divulgue;