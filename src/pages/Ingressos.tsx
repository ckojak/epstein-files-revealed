import { SiteHeader } from "@/components/evento/SiteHeader";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, AtSign, Check, Clock3, Lightbulb, MessageCircle, Mic2, ShieldCheck, Ticket } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/evento/Countdown";
import { GrupoVipButton } from "@/components/evento/GrupoVipButton";
import { MODULOS } from "@/config/modulos";
import { PALESTRANTES } from "@/config/palestrantes";
import { EVENT_DATE } from "@/config/site";
import { useEventPublic } from "@/hooks/useEventPublic";

const blocos = [
  "A mentalidade de quem empreende",
  "Transforme dificuldades em oportunidades",
  "Como começar um negócio com poucos recursos",
  "Vendas, a habilidade que movimenta negócios",
  "Dinheiro, organização e gestão",
  "Plano de ação para os próximos 30 dias",
];
const publico = ["Trabalhadores", "Profissionais autônomos", "Pessoas desempregadas", "Pequenos empreendedores", "Quem deseja iniciar um negócio"];
const perguntas = [
  ["Quando será o evento?", "O evento será em 20 de dezembro de 2026. Horário e plataforma serão divulgados no canal do WhatsApp."],
  // TODO: Ao colar os links da PremierPass, restaurar: "Escolha seu módulo e clique em “Quero adquirir o meu”. A compra é feita no site da PremierPass. Leia os Termos de Serviço antes de comprar."
  ["Como faço para comprar?", "Ingressos em breve. Os links de compra de cada módulo na PremierPass serão disponibilizados aqui. Acompanhe os avisos no canal do WhatsApp e leia os Termos de Serviço antes de comprar."],
  ["Recebo certificado?", "O Módulo 1 inclui certificado digital de participação no evento."],
  ["A mentoria é individual?", "Não, é coletiva."],
  ["Tem garantia de resultado?", "Não. O evento oferece conhecimento e orientação; os resultados dependem de cada pessoa."],
];
// TODO: Ao colar os links da PremierPass, restaurar: "Vendas abertas. Escolha seu módulo para participar da live privada e acompanhe os avisos no canal do WhatsApp."
const avisoGrupo = "Ingressos em breve. Escolha seu módulo para participar da live privada e acompanhe os avisos no canal do WhatsApp.";

const dataEvento = new Date(`${EVENT_DATE}T12:00:00`).toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

function InstagramLink({ instagram }: { instagram?: string }) {
  const handle = instagram?.trim().replace(/^@+/, "");
  if (!handle) return null;
  return (
    <a
      href={`https://instagram.com/${encodeURIComponent(handle)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex max-w-full items-center gap-2 text-sm text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
    >
      <AtSign className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0 break-all">@{handle}</span>
    </a>
  );
}

const Ingressos = () => {
  const { data } = useEventPublic();

  useEffect(() => {
    const anterior = document.title;
    document.title = "TV Oculta Ingressos";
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
          <span className="flex items-center gap-2 text-xs font-semibold"><Ticket className="h-4 w-4 text-primary" aria-hidden="true" />TV Oculta</span>
        </div>
      </header>

      <main>
        <section className="border-b border-border px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Próximo evento · {dataEvento}</p>
            <h1 className="event-heading text-4xl leading-tight sm:text-5xl">Mente de Empreendedor</h1>
            <p className="mt-2 text-lg font-medium text-primary">Do Funcionário ao Empresário</p>
            <p className="mb-6 mt-3 max-w-xl text-sm leading-7 text-muted-foreground">Live privada com palestras ao vivo e 30 dias de acompanhamento com um mentor.</p>
            <Countdown />
          </div>
        </section>

        <section id="planos" className="scroll-mt-6 border-b border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center">
              <p className="mb-3 text-xs font-semibold uppercase text-primary">Ingressos</p>
              <h2 className="event-heading text-3xl md:text-4xl">Escolha o seu módulo.</h2>
              <p className="mt-4 text-sm text-muted-foreground">Live privada + 30 dias de acompanhamento. A compra é feita no site da PremierPass.</p>
            </div>
            <div className="grid items-stretch gap-4 lg:grid-cols-3">
              {MODULOS.map((modulo) => (
                <article
                  key={modulo.numero}
                  className={`flex flex-col rounded-lg border bg-card p-6 md:p-7 ${modulo.numero === "03" ? "border-primary/60" : "border-border"}`}
                >
                  <p className="text-xs text-primary">Módulo {Number(modulo.numero)}</p>
                  <h3 className="mt-3 text-xl font-semibold">{modulo.nome}</h3>
                  <p className="mt-3 border-b border-border pb-6 text-sm leading-6 text-muted-foreground">{modulo.resumo}</p>
                  <ul className="mt-6 space-y-4">
                    {modulo.conteudo.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    {modulo.premierPassUrl ? (
                      <Button asChild className="h-auto min-h-12 w-full whitespace-normal px-4 py-3">
                        <a href={modulo.premierPassUrl} target="_blank" rel="noopener noreferrer">
                          Quero adquirir o meu
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </Button>
                    ) : (
                      <Button disabled className="h-auto min-h-12 w-full whitespace-normal px-4 py-3">Ingressos em breve</Button>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className="mx-auto mt-9 max-w-xl text-center">
              <p className="mb-6 text-base font-medium leading-7 text-primary">{avisoGrupo}</p>
              <GrupoVipButton />
            </div>
          </div>
        </section>

        <section id="palestrantes" className="scroll-mt-6 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Quem vai estar com você</p>
            <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 md:flex-row md:items-end">
              <h2 className="event-heading text-3xl md:text-4xl">Palestrantes e convidados especiais</h2>
              <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                <Clock3 className="h-4 w-4 text-primary" aria-hidden="true" />
                Duração total estimada: 2h15
              </span>
            </div>
            <div className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {PALESTRANTES.map((palestrante) => (
                <article key={palestrante.tema} className="min-w-0 rounded-2xl border border-foreground/10 bg-card/70 p-6">
                  <Mic2 className="mb-5 h-7 w-7 text-primary" aria-hidden="true" />
                  <h3 className="event-heading break-words text-2xl">{palestrante.nome || "Convidado Especial"}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{palestrante.descricao}</p>
                  <p className="mt-5 text-lg font-medium leading-7">{palestrante.tema}</p>
                  <p className="mt-2 text-sm text-primary">{palestrante.duracao}</p>
                  <InstagramLink instagram={palestrante.instagram} />
                </article>
              ))}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data?.speakers.map((speaker) => (
                <article key={speaker.id} className="min-w-0 rounded-2xl border border-foreground/10 bg-card/70 p-6">
                  {speaker.photo && (
                    <img src={speaker.photo} alt={speaker.nome} loading="lazy" className="mb-5 aspect-square w-full rounded-lg object-cover" />
                  )}
                  <h3 className="event-heading break-words text-2xl">{speaker.nome}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{speaker.bio}</p>
                  <p className="mt-5 text-lg font-medium">{speaker.tema}</p>
                  {speaker.duracao && <p className="mt-2 text-sm text-primary">{speaker.duracao}</p>}
                  <InstagramLink instagram={speaker.instagram} />
                </article>
              ))}
            </div>
            <p className="mt-6 text-xs leading-6 text-muted-foreground">
              Abertura 10 min · Palestra principal 60 min · Intervalo 5 min · Convidados 45 min · Encerramento 15 min
            </p>
          </div>
        </section>

        <section className="border-y border-border px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase text-primary">Para quem é</p>
              <h2 className="event-heading text-3xl leading-tight md:text-4xl">Um novo caminho começa com uma nova visão.</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                Para reconhecer oportunidades, validar uma ideia e sair com um primeiro passo prático — respeitando o seu momento e a sua realidade.
              </p>
            </div>
            <ul className="divide-y divide-border">
              {publico.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3 text-sm">
                  <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.4fr] md:gap-14">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase text-primary">No palco principal</p>
              <h2 className="event-heading text-3xl md:text-4xl">Da ideia ao primeiro passo.</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                Uma nova visão, decisões mais conscientes e um plano para colocar suas ideias em movimento.
              </p>
            </div>
            <ol className="divide-y divide-border">
              {blocos.map((bloco, i) => (
                <li key={bloco} className="flex gap-4 py-4 first:pt-0">
                  <span className="min-w-6 text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm leading-6">{bloco}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-border px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:gap-8">
            <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="mb-3 text-lg font-semibold">Compromisso responsável</h2>
              <p className="max-w-4xl text-sm leading-7 text-muted-foreground">
                Não prometemos riqueza rápida, ganhos garantidos nem resultados. Não incentivamos ninguém a largar o emprego por impulso ou assumir dívidas sem análise. A proposta é construir alternativas com conhecimento, validação e planejamento.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-6 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase text-primary">Perguntas frequentes</p>
              <h2 className="event-heading text-3xl md:text-4xl">Antes do primeiro passo.</h2>
            </div>
            <Accordion type="single" collapsible>
              {perguntas.map(([pergunta, resposta], i) => (
                <AccordionItem key={pergunta} value={`faq-${i}`}>
                  <AccordionTrigger className="gap-4 py-5 text-left text-sm hover:no-underline hover:text-primary">{pergunta}</AccordionTrigger>
                  <AccordionContent className="leading-7 text-muted-foreground">{resposta}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="border-t border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <Lightbulb className="mx-auto mb-5 h-7 w-7 text-primary" aria-hidden="true" />
            <h2 className="event-heading text-3xl leading-tight md:text-4xl">Seu próximo capítulo<br />começa agora.</h2>
            <p className="mx-auto mb-7 mt-5 max-w-lg text-sm leading-7 text-muted-foreground">{avisoGrupo}</p>
            <GrupoVipButton />
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              20/12/2026 · Horário e plataforma no canal do WhatsApp.
            </p>
          </div>
        </section>
      </main>

      <div className="px-5 py-5 text-center text-sm"><Link to="/termos" className="text-primary underline">Termos de Serviço</Link></div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios</footer>
    </div>
  );
};

export default Ingressos;