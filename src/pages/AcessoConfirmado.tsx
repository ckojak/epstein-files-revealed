import { useEffect,useState } from 'react';
import { Link,useSearchParams } from 'react-router-dom';
import { eventApi } from '@/lib/event-api';
import { ACCESS_VIDEOS,COURSE_CARDS,SKILLLINK_URL } from '@/config/site';
import { WHATSAPP_GROUP_URL } from '@/config/evento';
import { Button } from '@/components/ui/button';
import { CheckCircle2,Loader2,MessageCircle,Play,BookOpen } from 'lucide-react';
export default function AcessoConfirmado(){
  const [params]=useSearchParams(),[state,setState]=useState('checking'),[error,setError]=useState('');
  useEffect(()=>{
    let stopped=false;let timer:ReturnType<typeof setTimeout>|undefined;
    async function verify(){
      let saved:{purchase?:string;token?:string}={};try{saved=JSON.parse(sessionStorage.getItem('event_purchase')??'{}');}catch{/* invalid storage never grants access */}
      const purchase=params.get('purchase')??saved.purchase,token=params.get('token')??saved.token;
      if(!purchase||!token){setState('denied');setError('Acesse pelo link da sua compra ou pelo e-mail de confirmação.');return;}
      try{
        const result=await eventApi<{approved:boolean;product:string;status:string}>('verify',{purchase,token,payment_id:params.get('payment_id')??params.get('collection_id')??undefined});
        if(stopped)return;
        if(!['acesso','empreendedor','vip'].includes(result.product)){setState('denied');setError('Esta compra não inclui os planos do evento.');return;}
        if(result.approved){setState('approved');sessionStorage.setItem('event_purchase',JSON.stringify({purchase,token}));window.history.replaceState(null,'','/acesso-confirmado');}
        else{setState('pending');if(result.status==='pending'||result.status==='in_process'){timer=setTimeout(verify,5000);}else setError('O pagamento não está aprovado. Contate a organização se precisar de ajuda.');}
      }catch(err){if(!stopped){setState('denied');setError(err instanceof Error?err.message:'Acesso não autorizado.');}}
    }
    verify();return()=>{stopped=true;if(timer)clearTimeout(timer);};
  },[params]);
  return <div className="event-theme min-h-screen bg-background px-5 py-10 text-foreground"><main className="mx-auto max-w-5xl">{state!=='approved'?<div className="mx-auto max-w-lg py-16 text-center">{state==='checking'&&<Loader2 className="mx-auto mb-4 animate-spin text-primary"/>}<h1 className="event-heading text-3xl">{state==='checking'?'Verificando seu pagamento…':state==='pending'?'Aguardando confirmação do pagamento':'Acesso protegido'}</h1><p className="my-6 text-sm leading-7 text-muted-foreground">{error||'Assim que o Mercado Pago confirmar, seu acesso será liberado aqui.'}</p><Button asChild variant="outline"><Link to="/">Voltar ao evento</Link></Button></div>:<><div className="mb-10 text-center"><CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-primary"/><h1 className="event-heading text-4xl">Pagamento realizado com sucesso!</h1></div><div className="grid gap-6 md:grid-cols-2">{ACCESS_VIDEOS.map((url,i)=><section key={i}><h2 className="mb-3 text-lg font-semibold">{i===0?'Boas-vindas':'Seu próximo passo'} · 1 min</h2>{url?<video src={url} controls playsInline className="aspect-video w-full rounded-lg bg-secondary"/>:<div className="flex aspect-video items-center justify-center rounded-lg border border-border bg-secondary text-sm text-muted-foreground"><Play className="mr-3"/>Vídeo em preparação</div>}</section>)}</div><div className="my-10 text-center"><Button asChild className="h-auto min-h-16 w-full max-w-xl whitespace-normal px-8 py-5 text-lg"><a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle/>Acessar o canal</a></Button></div><section className="border-t border-border py-8"><h2 className="event-heading mb-6 text-3xl">Seus cursos</h2>{COURSE_CARDS.length?<div className="grid gap-4 md:grid-cols-3">{COURSE_CARDS.map(course=><article key={course.titulo} className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6"><BookOpen className="text-primary"/><h3 className="text-xl font-semibold">{course.titulo}</h3><p className="text-sm leading-6 text-muted-foreground">{course.descricao}</p>{course.url||SKILLLINK_URL?<Button asChild><a href={course.url||SKILLLINK_URL} target="_blank" rel="noopener noreferrer">Acessar curso</a></Button>:<Button disabled>Link em preparação</Button>}</article>)}</div>:<p className="text-sm text-muted-foreground">Os cursos da SkillLink serão disponibilizados aqui quando os títulos e links forem confirmados pela organização.</p>}</section></>}</main></div>;
}
