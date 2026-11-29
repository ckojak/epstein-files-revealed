import { useState } from 'react';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { TERMS_VERSION } from '@/config/site';
import { toast } from 'sonner';
export function useNewsCheckout(){
 const [email,setEmail]=useState(''),[loading,setLoading]=useState(false),[accepted,setAccepted]=useState(false);
 async function handleCheckout(){
  if(!accepted){toast.error('Aceite os Termos de Serviço para continuar.');return;}
  if(!z.string().email().max(255).safeParse(email.trim()).success){toast.error('Digite um e-mail válido para receber o acesso.');return;}
  setLoading(true);
  try{const {data,error}=await supabase.functions.invoke('create-preference',{body:{email:email.trim(),product:'news',accepted,terms_version:TERMS_VERSION,origin:window.location.origin}});if(error){const details=error.context instanceof Response?await error.context.json().catch(()=>null):null;throw new Error(details?.error??'Não foi possível abrir o pagamento.');}if(!data?.init_point)throw new Error('Pagamento indisponível.');window.location.assign(data.init_point);}catch(err){toast.error(err instanceof Error?err.message:'Tente novamente.');setLoading(false);}
 }
 return {email,setEmail,loading,accepted,setAccepted,handleCheckout};
}
