import { SiteHeader } from "@/components/evento/SiteHeader";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, Megaphone, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AD_CONTACT_URL } from "@/config/site";

const wa = (texto: string) => `${AD_CONTACT_URL}${encodeURIComponent(texto)}`;

const cadastrados = [
  "Perfil com redes sociais, cidade e temas de conteúdo",
  "Portfólio para apresentar seus trabalhos",
  "Sem mensalidade",
];

const embaixadores = [
  "Representam a TV Oculta perante empresas e público",
  "Captam empresas interessadas em divulgar",
  "Divulgam eventos da plataforma",
];

const passos = [
  ["Envie seu pedido", "Chame a equipe pelo WhatsApp e conte sobre você e suas redes."],
  ["Análise", "A equipe analisa cada perfil. Embaixadores passam por seleção com critérios e metas."],
  ["Comece a participar", "Aprovado, você entra na rede. Embaixadores assinam um contrato simples com as regras."],
];

const Influencers = () => {
  useEffect(() => {
    const anterior = document.title;
    document.title = "TV Oculta Influencers";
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
        <section className="border-b border-border px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-xs font-semibold uppercase text-primary">Negócios · Influência · Conhecimento</p>
            <h1 className="event-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">TV Oculta Influencers</h1>
            <p className="mt-5 max-w-xl text-xl font-medium text-primary sm:text-2xl">Transforme sua influência em oportunidades e negócios.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-auto min-h-12 py-3">
                <a href={wa("Quero me cadastrar como influenciador na TV Oculta.")} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />Quero me cadastrar</a>
              </Button>
              <Button asChild variant="outline" className="h-auto min-h-12 py-3">
                <a href={wa("Quero ser Embaixador TV Oculta.")} target="_blank" rel="noopener noreferrer"><Users className="h-4 w-4" aria-hidden="true" />Quero ser Embaixador</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Duas categorias</p>
            <h2 className="event-heading text-3xl md:text-4xl">Escolha como participar.</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="flex flex-col rounded-2xl border border-foreground/10 bg-card/70 p-6 md:p-7">
                <Users className="mb-5 h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-semibold">Influenciadores cadastrados</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">Pessoas que divulgam seus trabalhos, redes sociais e portfólio.</p>
                <p className="mt-5 border-b border-border pb-5 text-3xl font-semibold">Gratuito</p>
                <ul className="mt-5 space-y-3">{cadastrados.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}</ul>
                <div className="mt-auto pt-7">
                  <Button asChild className="h-auto min-h-12 w-full whitespace-normal py-3">
                    <a href={wa("Quero me cadastrar como influenciador na TV Oculta.")} target="_blank" rel="noopener noreferrer">Cadastrar pelo WhatsApp</a>
                  </Button>
                </div>
              </article>

              <article className="flex flex-col rounded-lg border border-primary/60 bg-card p-6 md:p-7">
                <Megaphone className="mb-5 h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-semibold">Embaixadores TV Oculta</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">Pessoas selecionadas para representar a plataforma, captar empresas e divulgar eventos.</p>
                <div className="mt-5 space-y-2 border-b border-border pb-5">
                  <p className="text-sm"><span className="text-2xl font-semibold">20%</span> por contrato de publicidade fechado e efetivamente pago</p>
                  <p className="text-sm"><span className="text-2xl font-semibold">10%</span> por venda de ingresso confirmada, conforme as regras da campanha</p>
                </div>
                <ul className="mt-5 space-y-3">{embaixadores.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}</ul>
                <div className="mt-auto pt-7">
                  <Button asChild variant="outline" className="h-auto min-h-12 w-full whitespace-normal py-3">
                    <a href={wa("Quero ser Embaixador TV Oculta.")} target="_blank" rel="noopener noreferrer">Quero ser Embaixador</a>
                  </Button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="event-heading text-3xl md:text-4xl">Divulgue seu perfil na TV Oculta</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">Divulgue seu perfil de influenciador na nossa página e no site.</p>
            <p className="mt-5 text-xl font-semibold">Valores a combinar</p>
            <Button asChild className="mt-7 h-auto min-h-12 whitespace-normal py-3">
              <a href={`https://wa.me/5521979934676?text=${encodeURIComponent("Quero divulgar meu perfil na TV Oculta.")}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />Quero divulgar meu perfil</a>
            </Button>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Como funciona</p>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {passos.map(([titulo, texto], i) => (
                <li key={titulo} className="rounded-2xl border border-foreground/10 bg-card/70 p-6">
                  <span className="text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-semibold">{titulo}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:gap-8">
            <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="mb-3 text-lg font-semibold">Regras claras</h2>
              <p className="max-w-4xl text-sm leading-7 text-muted-foreground">A comissão é calculada sobre o valor efetivamente recebido. Cancelamentos, estornos e inadimplência seguem as regras do contrato. Condições finais são definidas antes da participação. Não há garantia de ganhos, alcance ou vendas.</p>
            </div>
          </div>
        </section>
      </main>

      <div className="px-5 py-5 text-center text-sm"><Link to="/termos" className="text-primary underline">Termos de Serviço</Link></div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios</footer>
    </div>
  );
};

export default Influencers;