import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { json,syncPayment,deliverPaymentEmail,ProviderError } from '../_shared/payments.ts';
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 try{
  const url=new URL(req.url),body=await req.json().catch(()=>({}));
  const type=body.type??body.topic??url.searchParams.get('type')??url.searchParams.get('topic');
  if(type&&type!=='payment')return json({received:true});
  const id=String(body.data?.id??url.searchParams.get('data.id')??body.id??url.searchParams.get('id')??'');
  if(!/^\d{1,30}$/.test(id))return json({received:true});
  const {record}=await syncPayment(id);if(record)await deliverPaymentEmail(record);
  return json({received:true});
 }catch(error){if(error instanceof ProviderError&&error.status===404)return json({received:true});return json({error:'Não foi possível processar a notificação.'},500);}
});
