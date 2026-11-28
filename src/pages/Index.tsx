import { ArrowDown, BriefcaseBusiness, Check, Clock3, Lightbulb, MessageCircle, Mic2, Monitor, ShieldCheck, Video } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { GrupoVipButton } from "@/components/evento/GrupoVipButton";
import { PLANOS } from "@/config/evento";
import workspace from "@/assets/entrepreneur-workspace.png.asset.json";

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
  ["Quando será o evento?", "Data, horário e plataforma serão divulgados no canal do WhatsApp."],
  ["Como faço para pagar?", "O pagamento será liberado em breve; avisaremos primeiro no canal."],
  ["Recebo certificado?", "O Plano 1 inclui certificado digital de participação no evento."],
  ["A mentoria é individual?", "Não, é coletiva."],
  ["Tem garantia de resultado?", "Não. O evento oferece conhecimento e orientação; os resultados dependem de cada pessoa."],
];
const avisoGrupo = "Entre no canal para não perder sua vaga. O pagamento será liberado em breve e avisaremos primeiro no canal.";

const Index = () => (
  <div className="event-theme min-h-screen bg-background text-foreground">
    <header className="border-b border-border px-5 py-5 md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-xs font-semibold leading-relaxed sm:text-sm">Network Gestões<br className="sm:hidden" /> e Negócios</span>
        </div>
        <span className="flex items-center gap-2 text-xs text-muted-foreground"><Monitor className="h-4 w-4" aria-hidden="true" />Evento online</span>
      </div>
    </header>

    <main>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={workspace.url} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-40 md:opacity-65" />
        <div className="absolute inset-0 -z-10 bg-background/55 md:bg-background/35" />
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:px-8 md:pb-20 md:pt-20">
          <div className="max-w-2xl">
            <p className="mb-7 flex items-center gap-2 text-xs font-medium leading-relaxed text-primary"><span className="h-px w-7 shrink-0 bg-primary" />Evento online · Network Gestões e Negócios</p>
            <h1 className="event-heading text-5xl leading-[1.08] sm:text-6xl lg:text-7xl">Mente de<br />Empreendedor</h1>
            <p className="mt-5 text-xl font-medium text-primary sm:text-2xl">Do Funcionário ao Empresário</p>
            <p className="mb-8 mt-6 max-w-lg text-base leading-7 text-foreground/85">Você não precisa nascer empresário. Precisa desenvolver conhecimento, visão, disciplina e aprender a transformar oportunidades em negócios.</p>
            <GrupoVipButton />
            <p className="mt-4 max-w-sm text-xs leading-6 text-muted-foreground">Entre no canal para não perder sua vaga. Data, horário e plataforma serão divulgados lá.</p>
          </div>
          <div className="mt-10 flex items-center gap-3 text-xs text-muted-foreground md:mt-14"><ArrowDown className="h-4 w-4 text-primary" aria-hidden="true" />Conhecimento. Visão. Primeiro passo.</div>
        </div>
      </section>

      <section className="border-b border-border px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16">
          <div><p className="mb-3 text-xs font-semibold uppercase text-primary">Para quem é</p><h2 className="event-heading text-3xl leading-tight md:text-4xl">Um novo caminho começa<br className="hidden lg:block" /> com uma nova visão.</h2><p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">Para reconhecer oportunidades, validar uma ideia e sair com um primeiro passo prático — respeitando o seu momento e a sua realidade.</p></div>
          <ul className="divide-y divide-border">{publico.map((item) => <li key={item} className="flex items-center gap-3 py-3 text-sm"><Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}</ul>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase text-primary">O encontro</p>
          <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 md:flex-row md:items-end"><h2 className="event-heading text-3xl md:text-4xl">Conhecimento que vira direção.</h2><span className="flex items-center gap-2 text-sm text-muted-foreground"><Clock3 className="h-4 w-4 text-primary" aria-hidden="true" />Duração total estimada: 2h15</span></div>
          <div className="grid gap-8 pt-8 md:grid-cols-[1fr_1.4fr] md:gap-14">
            <div><Mic2 className="mb-5 h-8 w-8 text-primary" aria-hidden="true" /><h3 className="event-heading text-3xl">Celso Menezes</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Empresário, mentor empresarial e palestrante</p><p className="mt-5 text-lg font-medium">Do Funcionário ao Empresário</p><p className="mt-2 text-sm text-primary">Palestra · 60 min</p></div>
            <ol className="divide-y divide-border">{blocos.map((bloco, i) => <li key={bloco} className="flex gap-4 py-4 first:pt-0"><span className="min-w-6 text-xs text-primary">{String(i + 1).padStart(2, "0")}</span><span className="text-sm leading-6">{bloco}</span></li>)}</ol>
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-lg border border-border bg-card p-6 sm:flex-row sm:items-center sm:gap-6"><Video className="h-7 w-7 shrink-0 text-primary" aria-hidden="true" /><div className="flex-1"><h3 className="text-lg font-semibold">Convidado especial</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Oportunidades digitais (TikTok, TikTok Shop, aplicativos e assuntos relacionados)</p></div><span className="text-sm text-primary">45 min</span></div>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">Abertura 10 min · Palestra do Celso 60 min · Intervalo 5 min · Convidado 45 min · Encerramento 15 min</p>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center"><p className="mb-3 text-xs font-semibold uppercase text-primary">Planos de participação</p><h2 className="event-heading text-3xl md:text-4xl">Escolha o seu próximo passo.</h2><p className="mt-4 text-sm text-muted-foreground">Pagamento ainda não disponível.</p></div>
          <div className="grid items-stretch gap-4 lg:grid-cols-3">{PLANOS.map((plano) => <article key={plano.numero} className={`flex flex-col rounded-lg border bg-card p-6 md:p-7 ${plano.numero === "03" ? "border-primary/60" : "border-border"}`}>
            <p className="text-xs text-primary">Plano {Number(plano.numero)}</p><h3 className="mt-3 text-xl font-semibold">{plano.nome}</h3><p className="mt-5 border-b border-border pb-6 text-3xl font-semibold">{plano.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
            <ul className="mt-6 space-y-4">{plano.beneficios.map((beneficio) => <li key={beneficio} className="flex gap-3 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{beneficio}</li>)}</ul>
            {"observacao" in plano && <p className="mt-6 border-t border-border pt-5 text-xs leading-6 text-muted-foreground">{plano.observacao}</p>}
          </article>)}</div>
          <div className="mx-auto mt-9 max-w-xl text-center"><p className="mb-6 text-base font-medium leading-7 text-primary">{avisoGrupo}</p><GrupoVipButton /></div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16">
          <div><p className="mb-3 text-xs font-semibold uppercase text-primary">Histórias & negócios</p><h2 className="event-heading text-3xl leading-tight md:text-4xl">Vitrine de Empreendedores<br /><span className="text-primary">Central Notícias</span></h2></div>
          <div className="space-y-5 text-sm leading-7 text-muted-foreground"><p>Participantes podem enviar um vídeo curto apresentando sua história, empresa, produto ou serviço. A equipe da Central Notícias seleciona conforme critério editorial.</p><p className="border-l-2 border-primary pl-5 text-foreground">A participação não significa publicação automática nem alcance garantido. Depende de autorização por escrito, seleção editorial e disponibilidade da página.</p><p>Plano 3 tem prioridade na análise, o que não garante publicação.</p></div>
        </div>
      </section>

      <section className="border-y border-border px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:gap-8"><ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" /><div><h2 className="mb-3 text-lg font-semibold">Compromisso responsável</h2><p className="max-w-4xl text-sm leading-7 text-muted-foreground">Não prometemos riqueza rápida, ganhos garantidos nem resultados. Não incentivamos ninguém a largar o emprego por impulso ou assumir dívidas sem análise. A proposta é construir alternativas com conhecimento, validação e planejamento.</p></div></div>
      </section>

      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.4fr] md:gap-16"><div><p className="mb-3 text-xs font-semibold uppercase text-primary">Perguntas frequentes</p><h2 className="event-heading text-3xl md:text-4xl">Antes do primeiro passo.</h2></div><Accordion type="single" collapsible>{perguntas.map(([pergunta, resposta], i) => <AccordionItem key={pergunta} value={`faq-${i}`}><AccordionTrigger className="gap-4 py-5 text-left text-sm hover:no-underline hover:text-primary">{pergunta}</AccordionTrigger><AccordionContent className="leading-7 text-muted-foreground">{resposta}</AccordionContent></AccordionItem>)}</Accordion></div>
      </section>

      <section className="border-t border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-2xl text-center"><Lightbulb className="mx-auto mb-5 h-7 w-7 text-primary" aria-hidden="true" /><h2 className="event-heading text-3xl leading-tight md:text-4xl">O seu próximo capítulo<br />começa com conhecimento.</h2><p className="mx-auto mb-7 mt-5 max-w-lg text-sm leading-7 text-muted-foreground">{avisoGrupo}</p><GrupoVipButton /><p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground"><MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />Data, horário e plataforma no canal do WhatsApp.</p></div>
      </section>
    </main>
    <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios · Palestrante: Celso Menezes</footer>
  </div>
);

export default Index;
