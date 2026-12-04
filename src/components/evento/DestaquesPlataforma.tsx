import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Building2, GraduationCap, Mic2, Newspaper, Ticket, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

type Destino = { rotulo: string; href: string };

const CHIPS: Destino[] = [
  { rotulo: "Notícias", href: "/noticias" },
  { rotulo: "Empresas", href: "/empresas" },
  { rotulo: "Influenciadores", href: "/influencers" },
  { rotulo: "Palestrantes", href: "/speakers" },
  { rotulo: "Mentores", href: "/cursos" },
  { rotulo: "Cursos", href: "/cursos" },
  { rotulo: "Eventos", href: "/eventos" },
  { rotulo: "Planos", href: "/ingressos" },
  { rotulo: "Publicidade", href: "/divulgue" },
];

const CARDS: (Destino & { descricao: string; icone: ReactNode; imagem?: string; alt?: string })[] = [
  { rotulo: "Empresas em destaque", href: "/empresas", descricao: "Marcas e serviços anunciados, em foto ou vídeo.", icone: <Building2 className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/v2/empresas.jpg", alt: "Reunião de negócios em escritório moderno" },
  { rotulo: "Influenciadores", href: "/influencers", descricao: "Talentos disponíveis para campanhas.", icone: <Users className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/v2/influenciadores.jpg", alt: "Criadores de conteúdo gravando em estúdio" },
  { rotulo: "Palestrantes", href: "/speakers", descricao: "Profissionais para eventos.", icone: <Mic2 className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/v2/palestrantes.jpg", alt: "Palestrante em palco iluminado" },
  { rotulo: "Últimas notícias", href: "/noticias", descricao: "Notícias exclusivas em tempo real: Banco Master, caso Epstein e mais.", icone: <Newspaper className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/v2/noticias.jpg", alt: "Redação com telas de notícias" },
  { rotulo: "Cursos e Mentorias", href: "/cursos", descricao: "Cursos práticos e mentoria para o próximo passo.", icone: <GraduationCap className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/v2/cursos.jpg", alt: "Pessoa estudando curso online" },
  { rotulo: "Planos e ingressos", href: "/ingressos", descricao: "Veja as palestras e o que cada plano inclui, e adquira o seu ingresso.", icone: <Ticket className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/v2/ingressos.jpg", alt: "Plateia em evento ao vivo" },
];

const ehRota = (href: string) => href.startsWith("/");

function Alvo({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return ehRota(href) ? <Link to={href} className={className}>{children}</Link> : <a href={href} className={className}>{children}</a>;
}

function CapaCard({ imagem, alt, icone }: { imagem?: string; alt?: string; icone: ReactNode }) {
  const [falhou, setFalhou] = useState(false);
  const base = "relative aspect-[16/10] overflow-hidden rounded-2xl border border-foreground/10";
  if (!imagem || falhou) {
    return <div className={`${base} flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,hsl(var(--primary)/0.35),hsl(var(--card))_70%)] text-primary`}>{icone}</div>;
  }
  return (
    <div className={`${base} bg-card`}>
      <img src={imagem} alt={alt ?? ""} loading="lazy" onError={() => setFalhou(true)} className="h-full w-full object-cover brightness-90 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" aria-hidden="true" />
      <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl border border-foreground/15 bg-background/50 text-primary backdrop-blur [&>svg]:h-5 [&>svg]:w-5">{icone}</span>
    </div>
  );
}

export function DestaquesPlataforma() {
  return (
    <section id="destaques" className="scroll-mt-6 border-b border-border px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="event-heading text-3xl md:text-4xl">O que você encontra na plataforma</h2>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Atalhos da plataforma">
          {CHIPS.map((chip) => (
            <Alvo key={chip.rotulo} href={chip.href} className="inline-flex min-h-11 items-center rounded-full border border-foreground/10 bg-secondary/50 px-4 text-sm text-foreground/90 backdrop-blur transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">{chip.rotulo}</Alvo>
          ))}
        </div>

        <h3 className="event-heading mt-12 text-2xl md:text-3xl">Destaques da plataforma</h3>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <Alvo key={card.rotulo} href={card.href} className="group block min-w-0 rounded-2xl border border-foreground/10 bg-card/60 p-3 pb-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_50px_-20px_hsl(var(--primary)/0.6)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
              <CapaCard imagem={card.imagem} alt={card.alt} icone={card.icone} />
              <p className="mt-4 px-2 text-lg font-semibold leading-snug">{card.rotulo}</p>
              <p className="mt-1 px-2 text-sm leading-6 text-muted-foreground">{card.descricao}</p>
            </Alvo>
          ))}
        </div>

        <div className="mt-8 max-w-xl rounded-2xl border border-foreground/10 bg-card/70 p-8">
          <p className="text-xl font-semibold">Quer divulgar seu negócio?</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">Cadastre sua empresa na TV OCULTA e apresente sua marca para novos públicos.</p>
          <Button asChild variant="outline" className="mt-5 h-auto min-h-12 py-3"><Link to="/divulgue">Quero anunciar</Link></Button>
        </div>
      </div>
    </section>
  );
}