import { SiteHeader } from "@/components/evento/SiteHeader";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Check, MessageCircle, Monitor, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AD_CONTACT_URL, EVENT_DATE } from "@/config/site";

const wa = (texto: string) => `${AD_CONTACT_URL}${encodeURIComponent(texto)}`;

const dataEvento = new Date(`${EVENT_DATE}T12:00:00`).toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const TIPOS = [
  "Palestras presenciais e online",
  "Congressos",
  "Workshops",
  "Cursos e treinamentos",
  "Mentorias",
  "Encontros empresariais",
];

const FORMATOS = [
  {
    nome: "Divulgação básica",
    valor: "Gratuito",
    descricao: "Cadastro simples do evento, sujeito à aprovação.",
    itens: ["Cadastro do evento", "Análise da equipe antes de publicar"],
    ativo: true,
  },
  {
    nome: "Evento em destaque",
    valor: "R$ 49,90",
    descricao: "Posição de destaque na listagem de eventos.",
    itens: ["Tudo da divulgação básica", "Destaque na listagem"],
    ativo: false,
  },
  {
    nome: "Evento patrocinado",
    valor: "R$ 149,90",
    descricao: "Destaque ampliado e divulgação especial.",
    itens: ["Tudo do evento em destaque", "Destaque ampliado", "Divulgação especial"],
    ativo: false,
  },
];

const Eventos = () => {
  useEffect(() => {
    const anterior = document.title;
    document.title = "TV Oculta Eventos";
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
          <span className="flex items-center gap-2 text-xs font-semibold"><Calendar className="h-4 w-4 text-primary" aria-hidden="true" />TV Oculta</span>
        </div>
      </header>

      <main>
        <section className="border-b border-border px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-xs font-semibold uppercase text-primary">Palestras, congressos e workshops</p>
            <h1 className="event-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">TV Oculta Eventos</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-foreground/85">Descubra eventos de negócios e conhecimento, ou divulgue o seu.</p>
            <div className="mt-8 max-w-sm">
              <Button asChild className="h-auto min-h-12 w-full whitespace-normal py-3">
                <a href={wa("Quero divulgar meu evento na TV Oculta Eventos.")} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />Quero divulgar meu evento</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Em destaque</p>
            <h2 className="event-heading text-3xl md:text-4xl">Próximo evento</h2>
            <article className="mt-8 max-w-2xl rounded-lg border border-primary/60 bg-card p-6 md:p-8">
              <p className="flex items-center gap-2 text-xs text-primary"><Monitor className="h-4 w-4" aria-hidden="true" />Evento online</p>
              <h3 className="event-heading mt-4 text-3xl">Mente de Empreendedor</h3>
              <p className="mt-2 text-lg font-medium text-primary">Do Funcionário ao Empresário</p>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground"><Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />{dataEvento}</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">Live privada e exclusiva para assinantes. Horário e plataforma divulgados no canal do WhatsApp.</p>
              <Button asChild className="mt-6 h-auto min-h-12 w-full max-w-xs py-3">
                <a href="/#planos">Ver planos de participação</a>
              </Button>
            </article>
          </div>
        </section>

        <section className="border-y border-border px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">O que divulgamos</p>
            <h2 className="event-heading text-3xl md:text-4xl">Tipos de evento</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TIPOS.map((tipo) => (
                <li key={tipo} className="flex items-center gap-3 rounded-2xl border border-foreground/10 bg-card/70 px-5 py-4 text-sm"><Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{tipo}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Divulgue seu evento</p>
            <h2 className="event-heading text-3xl md:text-4xl">Formatos de divulgação</h2>
            <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
              {FORMATOS.map((formato) => (
                <article key={formato.nome} className={`flex flex-col rounded-lg border bg-card p-6 md:p-7 ${formato.nome === "Evento patrocinado" ? "border-primary/60" : "border-border"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{formato.nome}</h3>
                    {!formato.ativo && <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Em breve</span>}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{formato.descricao}</p>
                  <p className="mt-5 border-b border-border pb-5 text-3xl font-semibold">{formato.valor}</p>
                  <ul className="mt-5 space-y-3">
                    {formato.itens.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}
                  </ul>
                  <div className="mt-auto pt-7">
                    <Button asChild variant={formato.ativo ? "default" : "outline"} className="h-auto min-h-12 w-full whitespace-normal py-3">
                      <a href={wa(formato.ativo ? "Quero cadastrar meu evento na TV Oculta (divulgação básica)." : `Quero ser avisado quando o formato ${formato.nome} estiver disponível.`)} target="_blank" rel="noopener noreferrer">{formato.ativo ? "Cadastrar pelo WhatsApp" : "Quero ser avisado"}</a>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:gap-8">
            <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="mb-3 text-lg font-semibold">Regras claras</h2>
              <p className="max-w-4xl text-sm leading-7 text-muted-foreground">Todo evento passa por aprovação antes de ser publicado. Não há garantia de público, alcance ou vendas. A venda de ingressos pela plataforma ainda não está disponível.</p>
            </div>
          </div>
        </section>
      </main>

      <div className="px-5 py-5 text-center text-sm"><Link to="/termos" className="text-primary underline">Termos de Serviço</Link></div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios</footer>
    </div>
  );
};

export default Eventos;