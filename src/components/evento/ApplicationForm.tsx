import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription } from '@/components/ui/dialog';
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from '@/components/ui/select';
import { TermsCheckbox } from './TermsCheckbox';
import { EventCheckout } from './EventCheckout';
import { eventApi } from '@/lib/event-api';
import { supabase } from '@/integrations/supabase/client';
import { AD_CONTACT_URL,AD_PLANS,TERMS_VERSION } from '@/config/site';
import { submissionSchema,videoDuration } from '@/lib/submission-validation';
import { Loader2,Send,MessageCircle } from 'lucide-react';
const initial={nome:'',tema:'',bio:'',empresa:'',responsavel:'',email:'',whatsapp:'',instagram:'',destination_url:''};
export function ApplicationForm({kind,defaultPlan='basico',label}:{kind:'ad'|'speaker';defaultPlan?:'basico'|'premium';label:string}) {
  const [open,setOpen]=useState(false),[fields,setFields]=useState(initial),[plan,setPlan]=useState(defaultPlan),[accepted,setAccepted]=useState(false),[file,setFile]=useState<File|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[result,setResult]=useState<{id:string;token?:string}|null>(null);
  const premium=kind==='ad'&&plan==='premium';
  const input=(key:keyof typeof initial,text:string,type='text',max=120)=><div><label htmlFor={`${kind}-${key}`} className="mb-2 block text-sm">{text}</label><Input id={`${kind}-${key}`} type={type} maxLength={max} required value={fields[key]} onChange={e=>setFields({...fields,[key]:e.target.value})}/></div>;
  async function submit(e:React.FormEvent){
    e.preventDefault();setError('');
    const parsed=submissionSchema.safeParse({...fields,nome:kind==='ad'?fields.empresa:fields.nome,accepted});
    if(!parsed.success){setError(parsed.error.issues[0]?.message??'Confira os campos.');return;}
    if(kind==='speaker'&&(!fields.tema.trim()||!fields.bio.trim())){setError('Preencha tema e mini bio.');return;}
    if(kind==='ad'&&(!fields.responsavel.trim()||!/^https:\/\//.test(fields.destination_url))){setError('Preencha o responsável e um destino HTTPS.');return;}
    if(!file){setError('Envie uma foto ou vídeo.');return;}
    const types=premium?['video/mp4','video/webm']:['image/jpeg','image/png','image/webp'];
    if(!types.includes(file.type)||file.size>(premium?50:10)*1024*1024){setError(premium?'Vídeo MP4/WebM até 50 MB.':'Foto JPG, PNG ou WebP até 10 MB.');return;}
    setBusy(true);
    try{
      const seconds=premium?await videoDuration(file):undefined;
      if(seconds!==undefined&&seconds>30) throw new Error('O vídeo deve ter até 30 segundos.');
      const upload=await eventApi<{id:string;path:string;token:string}>('upload',{kind:premium?'video':'photo',mime:file.type,size:file.size});
      const {error:uploadError}=await supabase.storage.from('event-submissions').uploadToSignedUrl(upload.path,upload.token,file,{contentType:file.type});
      if(uploadError) throw new Error('Falha ao enviar arquivo. Tente novamente.');
      const common={email:fields.email.trim(),whatsapp:fields.whatsapp.trim(),instagram:fields.instagram.trim(),accepted,terms_version:TERMS_VERSION,asset_path:upload.id};
      const body=kind==='ad'?{...common,empresa:fields.empresa.trim(),responsavel:fields.responsavel.trim(),plano:plan,destination_url:fields.destination_url.trim(),media_seconds:seconds}:{...common,nome:fields.nome.trim(),tema:fields.tema.trim(),bio:fields.bio.trim()};
      setResult(await eventApi<{id:string;token?:string}>(kind,body));
    }catch(err){setError(err instanceof Error?err.message:'Falha ao enviar.');}finally{setBusy(false);}
  }
  return <><Button onClick={()=>setOpen(true)} variant="outline" className="h-auto min-h-12 w-full whitespace-normal py-3"><Send/>{label}</Button><Dialog open={open} onOpenChange={setOpen}><DialogContent className="event-theme max-h-[90dvh] overflow-y-auto bg-background text-foreground"><DialogHeader><DialogTitle>{kind==='ad'?'Divulgue sua empresa':'Seja palestrante'}</DialogTitle><DialogDescription>{kind==='ad'?'Sua solicitação será analisada. A publicação exige pagamento e aprovação.':'Seu nome e seu perfil aparecem no site e nossas páginas divulgam você, após aprovação e conforme o combinado.'}</DialogDescription></DialogHeader>{result?<div className="space-y-5"><p role="status" className="text-primary">Solicitação recebida! Aguarde a análise da organização.</p>{kind==='ad'&&(AD_PLANS[plan].valor===null?<Button asChild className="h-auto whitespace-normal py-3"><a href={`${AD_CONTACT_URL}${encodeURIComponent(`Quero divulgar ${fields.empresa}. Plano ${AD_PLANS[plan].nome}. Pedido ${result.id}`)}`} target="_blank" rel="noopener noreferrer"><MessageCircle/>Consultar valor no WhatsApp</a></Button>:<EventCheckout product={`ad_${plan}`} label="Pagar anúncio" adId={result.id} adToken={result.token}/>)}<Button variant="outline" onClick={()=>setOpen(false)}>Fechar</Button></div>:<form onSubmit={submit} className="space-y-4">{kind==='ad'?<>{input('empresa','Empresa')}{input('responsavel','Responsável')}<label className="block text-sm">Plano</label><Select value={plan} onValueChange={v=>{setPlan(v as 'basico'|'premium');setFile(null);}}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="basico">Básico</SelectItem><SelectItem value="premium">Premium</SelectItem></SelectContent></Select>{input('destination_url','Link de destino (HTTPS)','url',2048)}</>:<>{input('nome','Nome / nome artístico')}{input('tema','Tema','text',200)}<div><label htmlFor="speaker-bio" className="mb-2 block text-sm">Mini bio (até 300 caracteres)</label><Textarea id="speaker-bio" maxLength={300} required value={fields.bio} onChange={e=>setFields({...fields,bio:e.target.value})}/></div></>}{input('instagram','@ Instagram','text',31)}{input('whatsapp','WhatsApp','tel',25)}{input('email','E-mail','email',255)}<div><label htmlFor={`${kind}-file`} className="mb-2 block text-sm">{premium?'Vídeo de até 30 segundos (MP4/WebM, até 50 MB)':'Logo / foto (JPG, PNG ou WebP, até 10 MB)'}</label><Input id={`${kind}-file`} type="file" accept={premium?'video/mp4,video/webm':'image/jpeg,image/png,image/webp'} required onChange={e=>setFile(e.target.files?.[0]??null)}/></div><TermsCheckbox accepted={accepted} onChange={setAccepted} section={kind==='ad'?'anuncios':'palestrantes'}/>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" disabled={!accepted||busy} className="w-full">{busy?<Loader2 className="animate-spin"/>:<Send/>}{busy?'Enviando…':'Enviar solicitação'}</Button></form>}</DialogContent></Dialog></>;
}
