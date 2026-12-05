import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Image, Newspaper, Radio, Ticket, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/evento/Countdown";
import { DestaquesPlataforma } from "@/components/evento/DestaquesPlataforma";
import { SiteHeader } from "@/components/evento/SiteHeader";
import { NewtookHero } from "@/components/evento/NewtookHero";
import { PublishedAds, SponsorsSection } from "@/components/evento/PromotionSections";
import { AD_PLANS, EVENT_DATE, NEWS_PRICE } from "@/config/site";
import { useEventPublic } from "@/hooks/useEventPublic";

const dataEvento = new Date(`${EVENT_DATE}T12:00:00`).toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

// WhatsApp para consultar valores dos planos de divulgação (55 + DDD 42 + 9 8442-5037)
const WHATSAPP_PLANOS = "5542984425037";

// Links antigos (ex.: tvoculta.online/#planos) continuam funcionando
const HASH_PARA_ROTA: Record<string, string> = {
  "#planos": "/ingressos",
  "#modulos": "/ingressos",
  "#faq": "/ingressos",
  "#palestrantes": "/ingressos",
  "#divulgue": "/divulgue",
  "#seja-palestrante": "/divulgue",
};

const Index = () => {
  const { data } = useEventPublic();
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const destino = HASH_PARA_ROTA[hash];
    if (destino) navigate(destino, { replace: true });
  }, [hash, navigate]);

  return (
    <div className="event-theme min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main>
        <Button asChild className="h-auto min-h-20 w-full rounded-none px-5 py-5 text-left md:px-8">
          <Link to="/noticias" className="flex flex-wrap items-center justify-center gap-3">
            <Radio className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span className="text-xl font-extrabold sm:text-3xl">NOTÍCIAS QUENTES AO VIVO</span>
            <ArrowRight className="h-6 w-6 shrink-0" aria-hidden="true" />
          </Link>
        </Button>
        <section aria-labelledby="noticias-top-40" className="border-b border-border px-5 py-8 md:px-8 md:py-10">
          <div className="mx-auto max-w-6xl">
            <article className="flex flex-col gap-6 rounded-lg border-2 border-primary bg-card p-6 shadow-glow-green md:flex-row md:items-center md:justify-between md:p-8">
              <div className="min-w-0">
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary"><Newspaper className="h-5 w-5" aria-hidden="true" />Notícias exclusivas</p>
                <h2 id="noticias-top-40" className="event-heading text-3xl md:text-4xl">Notícias Top 40</h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">As 40 notícias mais quentes reunidas em um só lugar. Acompanhe os destaques do Brasil e do mundo com acesso ao conteúdo completo.</p>
              </div>
              <div className="shrink-0 md:max-w-xs">
                <p className="text-4xl font-extrabold text-warning">{NEWS_PRICE.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
                <p className="mb-4 mt-2 text-sm text-muted-foreground">Pagamento único via PIX</p>
                <Button asChild className="h-auto min-h-12 w-full whitespace-normal py-3">
                  <a href="/noticias#checkout">Comprar acesso às notícias<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                </Button>
              </div>
            </article>
          </div>
        </section>
        <PublishedAds items={data?.ads ?? []} position="hero" />
        <NewtookHero />
        <DestaquesPlataforma />

        <section className="border-b border-border px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Sua marca em movimento</p>
            <h2 className="event-heading text-3xl md:text-4xl">Planos de divulgação</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {(["basico", "premium"] as const).map((plan) => (
                <article key={plan} className="flex flex-col gap-4 rounded-2xl border border-foreground/10 bg-card/70 p-6">
                  {plan === "basico" ? <Image className="text-primary" /> : <Video className="text-primary" />}
                  <h3 className="text-xl font-semibold">{AD_PLANS[plan].nome.toUpperCase()}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {plan === "basico"
                      ? "Empresa em foto/banner na parte de baixo do site + divulgação nas páginas @tvoculta e @centralnoticiaspr."
                      : "Tudo do Básico + vídeo pequeno no topo do site + destaque nas páginas @tvoculta e @centralnoticiaspr."}
                  </p>
                  <p className="text-sm text-primary">Consultar valores</p>
                  <Button asChild className="mt-auto h-auto min-h-12 w-full whitespace-normal py-3">
                    <a
                      href={`https://wa.me/${WHATSAPP_PLANOS}?text=${encodeURIComponent(
                        `Quero consultar o valor do plano ${AD_PLANS[plan].nome}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Quero divulgar
                    </a>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SponsorsSection items={data?.sponsors ?? []} />

        <section className="border-t border-border px-5 py-10 md:px-8">
          <div className="mx-auto max-w-6xl rounded-2xl border border-foreground/10 bg-card/70 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase text-primary">Próximo evento · {dataEvento}</p>
            <h2 className="event-heading mt-3 text-3xl md:text-4xl">Mente de Empreendedor</h2>
            <p className="mt-2 text-lg font-medium text-primary">Do Funcionário ao Empresário</p>
            <p className="mb-6 mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
              Live privada com palestras ao vivo e 30 dias de acompanhamento com um mentor.
            </p>
            <Countdown />
            <Button asChild className="mt-6 h-auto min-h-12 w-full whitespace-normal py-3 sm:w-auto">
              <Link to="/ingressos"><Ticket className="h-4 w-4" aria-hidden="true" />Ver ingressos e palestrantes</Link>
            </Button>
          </div>
        </section>

        <PublishedAds items={data?.ads ?? []} position="footer" />
      </main>

      <div className="px-5 py-5 text-center text-sm">
        <Link to="/termos" className="text-primary underline">Termos de Serviço</Link>
      </div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">
        Realização: Network Gestões e Negócios · Com profissionais do mercado digital, convidados especiais e páginas parceiras
      </footer>
    </div>
  );
};

export default Index;
