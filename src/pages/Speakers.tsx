import { SiteHeader } from "@/components/evento/SiteHeader";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, AtSign, Check, MessageCircle, Mic2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApplicationForm } from "@/components/evento/ApplicationForm";
import { useEventPublic } from "@/hooks/useEventPublic";
import { AD_CONTACT_URL } from "@/config/site";

const wa = (texto: string) => `${AD_CONTACT_URL}${encodeURIComponent(texto)}`;

const PLANOS_SPEAKERS = [
  {
    nome: "Perfil",
    valor: "Gratuito",
    descricao: "Cadastro e apresentação profissional.",
    itens: ["Foto, nome e mini bio", "Tema da palestra", "Link do seu Instagram"],
    ativo: true,
  },
  {
    nome: "Profissional",
    valor: "R$ 39,90",
    descricao: "Vídeo, portfólio e contato em destaque.",
    itens: ["Tudo do plano Perfil", "Vídeo de apresentação", "Portfólio e contato em destaque"],
    ativo: false,
  },
  {
    nome: "Autoridade",
    valor: "R$ 89,90",
    descricao: "Destaque na página inicial e divulgação especial.",
    itens: ["Tudo do plano Profissional", "Destaque na página inicial", "Divulgação especial"],
    ativo: false,
  },
];

function InstagramLink({ instagram }: { instagram?: string }) {
  const handle = instagram?.trim().replace(/^@+/, "");
  if (!handle) return null;
  return (
    <a href={`https://instagram.com/${encodeURIComponent(handle)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex max-w-full items-center gap-2 text-sm text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
      <AtSign className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0 break-all">@{handle}</span>
    </a>
  );
}

const Speakers = () => {
  const { data, isLoading } = useEventPublic();
  const speakers = data?.speakers ?? [];

  useEffect(() => {
    const anterior = document.title;
    document.title = "TV Oculta Speakers";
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
          <span className="flex items-center gap-2 text-xs font-semibold"><Mic2 className="h-4 w-4 text-primary" aria-hidden="true" />TV Oculta</span>
        </div>
      </header>

      <main>
        <section className="border-b border-border px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-xs font-semibold uppercase text-primary">Vitrine de palestrantes</p>
            <h1 className="event-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">TV Oculta Speakers</h1>
            <p className="mt-5 max-w-xl text-xl font-medium text-primary sm:text-2xl">Seu conhecimento merece alcançar novos públicos.</p>
            <div className="mt-8 flex max-w-md flex-col gap-3">
              <ApplicationForm kind="speaker" label="Quero ser palestrante" />
              <Button asChild variant="ghost" className="h-auto min-h-12 whitespace-normal py-3">
                <a href={wa("Quero contratar um palestrante da TV Oculta.")} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />Quero contratar um palestrante</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Quem está na vitrine</p>
            <h2 className="event-heading text-3xl md:text-4xl">Palestrantes</h2>
            {speakers.length > 0 ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {speakers.map((speaker) => (
                  <article key={speaker.id} className="min-w-0 rounded-2xl border border-foreground/10 bg-card/70 p-6">
                    {speaker.photo && <img src={speaker.photo} alt={speaker.nome} loading="lazy" className="mb-5 aspect-square w-full rounded-lg object-cover" />}
                    <h3 className="event-heading break-words text-2xl">{speaker.nome}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{speaker.bio}</p>
                    <p className="mt-5 text-lg font-medium leading-7">{speaker.tema}</p>
                    <InstagramLink instagram={speaker.instagram} />
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-8 rounded-2xl border border-foreground/10 bg-card/70 p-6 text-sm leading-7 text-muted-foreground">
                {isLoading ? "Carregando palestrantes…" : "Os primeiros perfis aprovados aparecem aqui. Quer estar entre eles? Faça seu cadastro gratuito."}
              </p>
            )}
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40 px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">Planos para palestrantes</p>
            <h2 className="event-heading text-3xl md:text-4xl">Escolha como aparecer.</h2>
            <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
              {PLANOS_SPEAKERS.map((plano) => (
                <article key={plano.nome} className={`flex flex-col rounded-lg border bg-card p-6 md:p-7 ${plano.nome === "Autoridade" ? "border-primary/60" : "border-border"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{plano.nome}</h3>
                    {!plano.ativo && <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Em breve</span>}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{plano.descricao}</p>
                  <p className="mt-5 border-b border-border pb-5 text-3xl font-semibold">{plano.valor}{plano.ativo ? "" : <span className="text-sm font-normal text-muted-foreground"> /mês</span>}</p>
                  <ul className="mt-5 space-y-3">
                    {plano.itens.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}
                  </ul>
                  <div className="mt-auto pt-7">
                    {plano.ativo ? (
                      <ApplicationForm kind="speaker" label="Cadastrar grátis" />
                    ) : (
                      <Button asChild variant="outline" className="h-auto min-h-12 w-full whitespace-normal py-3">
                        <a href={wa(`Quero ser avisado quando o plano ${plano.nome} de palestrantes estiver disponível.`)} target="_blank" rel="noopener noreferrer">Quero ser avisado</a>
                      </Button>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-xs leading-6 text-muted-foreground">Divulgação dos seus próprios eventos: em breve, na área TV Oculta Eventos.</p>
          </div>
        </section>

        <section className="px-5 py-10 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:gap-8">
            <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="mb-3 text-lg font-semibold">Regras claras</h2>
              <p className="max-w-4xl text-sm leading-7 text-muted-foreground">Todo perfil passa por análise e exige autorização de uso de imagem. A publicação depende de aprovação. Não há garantia de contratações, alcance ou resultado.</p>
            </div>
          </div>
        </section>
      </main>

      <div className="px-5 py-5 text-center text-sm"><Link to="/termos" className="text-primary underline">Termos de Serviço</Link></div>
      <footer className="border-t border-border px-5 py-7 text-center text-xs leading-6 text-muted-foreground">Realização: Network Gestões e Negócios</footer>
    </div>
  );
};

export default Speakers;