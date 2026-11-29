import { useState } from 'react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription } from '@/components/ui/dialog';
import { TermsCheckbox } from './TermsCheckbox';
import { TERMS_VERSION } from '@/config/site';
import { eventApi } from '@/lib/event-api';
import { priceFor,type Product } from '../../../supabase/functions/_shared/event-rules';
import { Loader2, ShoppingBag } from 'lucide-react';
export function EventCheckout({product,label,adId,adToken}:{product:Product;label:string;adId?:string;adToken?:string}) {
  const [open,setOpen]=useState(false),[email,setEmail]=useState(''),[accepted,setAccepted]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
  async function pay() {
    if(!accepted) return;
    if(!z.string().email().max(255).safeParse(email.trim()).success){setError('Informe um e-mail válido.');return;}
    setBusy(true);setError('');
    try {
      const data=await eventApi<{init_point:string;purchase:string;token:string}>('checkout',{product,email:email.trim(),accepted,terms_version:TERMS_VERSION,ad_id:adId,ad_token:adToken,origin:window.location.origin});
      sessionStorage.setItem('event_purchase',JSON.stringify({purchase:data.purchase,token:data.token}));
      window.location.assign(data.init_point);
    } catch(err){setError(err instanceof Error?err.message:'Tente novamente.');setBusy(false);}
  }
  return <><Button onClick={()=>setOpen(true)} className="mt-auto h-auto min-h-12 w-full whitespace-normal px-4 py-3"><ShoppingBag className="shrink-0"/>{label}</Button><Dialog open={open} onOpenChange={setOpen}><DialogContent className="event-theme bg-background text-foreground"><DialogHeader><DialogTitle>Confirmar compra</DialogTitle><DialogDescription>{label} · {priceFor(product)?.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</DialogDescription></DialogHeader><label className="text-sm" htmlFor={`email-${product}`}>E-mail para receber o acesso</label><Input id={`email-${product}`} type="email" autoComplete="email" maxLength={255} value={email} onChange={e=>setEmail(e.target.value)}/><TermsCheckbox accepted={accepted} onChange={setAccepted} section={product.startsWith('ad_')?'anuncios':'servico'}/>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={!accepted||busy} onClick={pay}>{busy?<Loader2 className="animate-spin"/>:<ShoppingBag/>}{busy?'Abrindo Mercado Pago…':'Pagar no Mercado Pago'}</Button><p className="text-xs leading-5 text-muted-foreground">Pagamento único. A liberação depende da confirmação do Mercado Pago.</p></DialogContent></Dialog></>;
}
