import { ApplicationForm } from './ApplicationForm';
import { contactUrl } from '@/config/modulos';
import { AD_PLANS,AD_CONTACT_URL } from '@/config/site';
import { SPONSORS,type Sponsor } from '@/config/sponsors';
import { type PublicAd } from '@/hooks/useEventPublic';
import { Button } from '@/components/ui/button';
import { FloatingAssistant } from './FloatingAssistant';
import { ArrowUpRight,AtSign,Image,Megaphone,MessageCircle,Video } from 'lucide-react';
export function SponsorCards({items}:{items:Sponsor[]}){return <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(item=><a key={item.instagram} href={item.url} target="_blank" rel="noopener noreferrer" className={`block min-w-0 cursor-pointer rounded-lg border bg-card p-6 transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-ring ${item.official?'border-primary/60':'border-border'}`}>{item.logo?<img src={item.logo} alt={item.nome} loading="lazy" className="mb-4 h-16 w-32 object-contain"/>:<AtSign className="mb-4 h-7 w-7 text-primary"/>}<h3 className="break-words text-xl font-semibold">{item.nome}</h3><p className="mt-3 flex items-center gap-2 break-all text-sm text-primary">@{item.instagram.replace(/^@/,'')}<ArrowUpRight className="shrink-0"/></p>{item.official&&<p className="mt-3 text-xs leading-5 text-muted-foreground">Páginas oficiais — Divulgação no site + nas nossas páginas</p>}</a>)}</div>;}
function SponsorsCarousel({items}:{items:Sponsor[]}){
  if(!items.length)return null;
  const base=Array.from({length:Math.max(1,Math.ceil(6/items.length))}).flatMap(()=>items);
  const loop=[...base,...base];
  return <div className="sponsors-marquee mt-8 overflow-hidden" aria-label="Carrossel de patrocinadores">
    <style>{`@keyframes sponsors-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}.sponsors-track{animation:sponsors-scroll 30s linear infinite}.sponsors-marquee:hover .sponsors-track,.sponsors-marquee:focus-within .sponsors-track{animation-play-state:paused}@media (prefers-reduced-motion:reduce){.sponsors-track{animation:none}.sponsors-marquee{overflow-x:auto}}`}</style>
    <div className="sponsors-track flex w-max" style={{animationDuration:`${Math.max(20,base.length*5)}s`}}>
      {loop.map((item,i)=><a key={`${item.instagram}-${i}`} href={item.url} target="_blank" rel="noopener noreferrer" aria-hidden={i>=base.length} tabIndex={i>=base.length?-1:0} className="mr-4 block w-64 shrink-0 rounded-lg border border-border bg-card p-6 transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-ring">
        {item.logo?<img src={item.logo} alt={item.nome} loading="lazy" className="mb-4 h-16 w-32 object-contain"/>:<AtSign className="mb-4 h-7 w-7 text-primary"/>}
        <h3 className="break-words text-lg font-semibold">{item.nome}</h3>
        <p className="mt-3 flex items-center gap-2 break-all text-sm text-primary">@{item.instagram.replace(/^@/,'')}<ArrowUpRight className="shrink-0"/></p>
      </a>)}
    </div>
  </div>;
}
export function PromotionSections(){
  return <>
    <section id="divulgue" className="scroll-mt-8 border-t border-border px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-semibold uppercase text-primary">Sua marca em movimento</p>
        <h2 className="event-heading text-3xl md:text-4xl">Divulgue sua empresa conosco</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {(['basico','premium'] as const).map(plan=><article key={plan} className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6">
            {plan==='basico'?<Image className="text-primary"/>:<Video className="text-primary"/>}
            <h3 className="text-xl font-semibold">{AD_PLANS[plan].nome.toUpperCase()}</h3>
            <p className="text-sm leading-7 text-muted-foreground">{plan==='basico'?'Empresa em foto/banner na parte de baixo do site + divulgação nas páginas @tvoculta e @centralnoticiaspr.':'Tudo do Básico + vídeo pequeno no topo do site + destaque nas páginas @tvoculta e @centralnoticiaspr.'}</p>
            <p className="text-sm text-primary">{AD_PLANS[plan].valor===null?'Valor e prazo sob consulta':`${AD_PLANS[plan].valor?.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})} · ${AD_PLANS[plan].dias??'prazo a combinar'} dias`}</p>
            {AD_PLANS[plan].valor===null&&<Button variant="ghost" asChild><a href={`${AD_CONTACT_URL}${encodeURIComponent(`Quero consultar o valor do anúncio ${AD_PLANS[plan].nome}`)}`} target="_blank" rel="noopener noreferrer">Consultar valor<ArrowUpRight/></a></Button>}
            <ApplicationForm kind="ad" defaultPlan={plan} label="Quero divulgar"/>
          </article>)}
        </div>
        <article className="mt-4 flex max-w-2xl flex-col gap-5 rounded-lg border border-border bg-card p-6 md:p-8">
          <Megaphone className="text-primary"/>
          <p className="text-sm leading-7 text-muted-foreground">Prefere falar com a equipe? Envie uma mensagem e receba a proposta ideal para o seu negócio.</p>
          <Button asChild variant="outline" className="h-auto min-h-12 w-full whitespace-normal py-3 sm:w-auto"><a href={contactUrl('Quero divulgar minha empresa na TV Oculta.')} target="_blank" rel="noopener noreferrer"><MessageCircle/>Enviar mensagem</a></Button>
        </article>
        <p className="mt-5 text-xs leading-6 text-muted-foreground">A exibição depende de pagamento aprovado, aprovação manual e prazo contratado. Não há garantia de alcance, vendas ou resultado.</p>
      </div>
    </section>
    <section id="seja-palestrante" className="border-t border-border px-5 py-12 md:px-8"><div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2"><div><p className="mb-3 text-xs font-semibold uppercase text-primary">Compartilhe sua experiência</p><h2 className="event-heading text-3xl">Palestrante</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Seu nome e seu perfil aparecem no site e nossas páginas divulgam você. Participação sujeita à análise, autorização de imagem e condições combinadas.</p></div><div className="flex items-center"><ApplicationForm kind="speaker" label="Quero ser palestrante"/></div></div></section>
    <FloatingAssistant/>
  </>;
}
export function PublishedAds({items,position}:{items:PublicAd[];position:'hero'|'footer'}){const ads=items.filter(a=>a.plano===(position==='hero'?'premium':'basico'));if(!ads.length)return null;return <div className={position==='hero'?'mx-auto mb-6 flex max-w-6xl flex-wrap justify-center gap-4 px-5 pt-6':'border-t border-border px-5 py-8'}><div className={position==='footer'?'mx-auto grid max-w-6xl gap-4 sm:grid-cols-3':'contents'}>{ads.map(ad=><a key={ad.id} href={ad.url} target="_blank" rel="noopener noreferrer" className={position==='hero'?'block w-full min-w-0 max-w-sm':'block min-w-0'}><p className="mb-2 text-xs text-muted-foreground">Publicidade · {ad.empresa}</p>{position==='hero'?<video src={ad.media} muted autoPlay loop playsInline className="aspect-square w-full rounded-lg bg-secondary object-cover" aria-label={ad.empresa}/>:<img src={ad.media} alt={ad.empresa} loading="lazy" className="aspect-video w-full rounded-lg object-contain"/>}{position==='hero'&&<span className="mt-2 inline-flex items-center gap-1 text-xs text-primary">Toque para ver mais<ArrowUpRight className="h-3 w-3"/></span>}</a>)}</div></div>;}
export function SponsorsSection({items}:{items:Sponsor[]}){const effective=new Map(SPONSORS.map(s=>[s.instagram.toLowerCase(),s]));items.forEach(s=>{if(s.status==='aprovado'||!s.status)effective.set(s.instagram.toLowerCase(),s);else effective.delete(s.instagram.toLowerCase());});return <section id="patrocinadores" className="scroll-mt-6 border-t border-border px-5 py-12 md:px-8"><div className="mx-auto max-w-6xl"><p className="mb-3 text-xs font-semibold uppercase text-primary">Conexões que apoiam</p><h2 className="event-heading text-3xl">Patrocinadores</h2><SponsorsCarousel items={[...effective.values()]}/></div></section>;}