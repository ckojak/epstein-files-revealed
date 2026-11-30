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
  { rotulo: "Empresas em destaque", href: "/empresas", descricao: "Marcas e serviços anunciados, em foto ou vídeo.", icone: <Building2 className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/empresas.jpg", alt: "Logo Central de Notícias Brasil" },
  { rotulo: "Influenciadores", href: "/influencers", descricao: "Talentos disponíveis para campanhas.", icone: <Users className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/influenciadores.jpg", alt: "Apresentador da TV Oculta" },
  { rotulo: "Palestrantes", href: "/speakers", descricao: "Profissionais para eventos.", icone: <Mic2 className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/palestrantes.jpg", alt: "Celso Menezes" },
  { rotulo: "Últimas notícias", href: "/noticias", descricao: "Notícias exclusivas em tempo real: Banco Master, caso Epstein e mais.", icone: <Newspaper className="h-12 w-12" aria-hidden="true" /> },
  { rotulo: "Cursos e Mentorias", href: "/cursos", descricao: "Cursos práticos e mentoria para o próximo passo.", icone: <GraduationCap className="h-12 w-12" aria-hidden="true" /> },
  { rotulo: "Planos e ingressos", href: "/ingressos", descricao: "Veja as palestras e o que cada plano inclui, e adquira o seu ingresso.", icone: <Ticket className="h-12 w-12" aria-hidden="true" />, imagem: "/destaques/ingressos.jpg", alt: "Plateia em evento" },
];

const ehRota = (href: string) => href.startsWith("/");

function Alvo({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return ehRota(href) ? <Link to={href} className={className}>{children}</Link> : <a href={href} className={className}>{children}</a>;
}

function CapaCard({ imagem, alt, icone }: { imagem?: string; alt?: string; icone: ReactNode }) {
  const [falhou, setFalhou] = useState(false);
  const base = "aspect-[4/3] overflow-hidden rounded-xl border border-border transition-colors group-hover:border-primary/60";
  if (!imagem || falhou) {
    return <div className={`${base} flex items-center justify-center bg-gradient-to-br from-secondary to-card text-primary`}>{icone}</div>;
  }
  return (
    <div className={`${base} bg-card`}>
      <img src={imagem} alt={alt ?? ""} loading="lazy" onError={() => setFalhou(true)} className="h-full w-full object-cover" />
    </div>
  );
}

export function DestaquesPlataforma() {
  return (
    <section id="destaques" className="scroll-mt-6 border-b border-border px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="event-heading text-3xl md:text-4xl">O que você encontra na plataforma</h2>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Atalhos da plataforma">
          {CHIPS.map((chip) => (
            <Alvo key={chip.rotulo} href={chip.href} className="rounded-full border border-border bg-secondary px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">{chip.rotulo}</Alvo>
          ))}
        </div>

        <h3 className="event-heading mt-12 text-2xl md:text-3xl">Destaques da plataforma</h3>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {CARDS.map((card) => (
            <Alvo key={card.rotulo} href={card.href} className="group block min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
              <CapaCard imagem={card.imagem} alt={card.alt} icone={card.icone} />
              <p className="mt-3 text-lg font-semibold leading-snug">{card.rotulo}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{card.descricao}</p>
            </Alvo>
          ))}
        </div>

        <div className="mt-8 max-w-xl rounded-xl border border-border bg-card p-6">
          <p className="text-xl font-semibold">Quer divulgar seu negócio?</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">Cadastre sua empresa na NEWTOOK e apresente sua marca para novos públicos.</p>
          <Button asChild variant="outline" className="mt-5 h-auto min-h-12 py-3"><Link to="/divulgue">Quero anunciar</Link></Button>
        </div>
      </div>
    </section>
  );
}