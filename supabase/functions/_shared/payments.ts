import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { checkoutSchema } from './validation.ts';
import { TERMS_VERSION, AD_PLANS, EMAIL_FROM } from './site-config.ts';
import { configuredOrigin } from './origins.ts';
import { priceFor, successPath, verifiedAmount } from './event-rules.ts';
export const db = () => {
 const url=Deno.env.get('SUPABASE_URL'),key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
 if(!url||!key)throw new Error('Serviço indisponível');
 return createClient(url,key);
};
export const json=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
export async function hash(token:string){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))).map(v=>v.toString(16).padStart(2,'0')).join('');}
export function metadata(req:Request){const candidate=(req.headers.get('x-forwarded-for')??'').split(',')[0].trim();return {ip:/^[\d.a-fA-F:]+$/.test(candidate)?candidate:null,user_agent:(req.headers.get('user-agent')??'').slice(0,1024)};}
export class ProviderError extends Error {constructor(public status:number,message:string){super(message);}}
async function provider(path:string,init?:RequestInit){
 const key=Deno.env.get('MERCADOPAGO_ACCESS_TOKEN');if(!key)throw new Error('Pagamento indisponível');
 const response=await fetch(`https://api.mercadopago.com/${path}`,{...init,headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json',...init?.headers}});
 if(!response.ok){const detail=await response.text();console.error('Mercado Pago request failed',response.status,detail);throw new ProviderError(response.status,`Mercado Pago recusou a solicitação (${response.status}).`);}
 return response.json();
}
export async function createPreference(req:Request,input:unknown){
 const parsed=checkoutSchema.safeParse(input);if(!parsed.success)return json({error:'Informe e-mail válido e aceite os termos atuais.'},400);
 const body=parsed.data;if(body.terms_version!==TERMS_VERSION)return json({error:'Releia a versão atual dos termos.'},400);
 const amount=priceFor(body.product);if(amount===null||amount<=0)return json({error:'Anúncio disponível apenas sob consulta.'},400);
 const client=db();
 if(body.product.startsWith('ad_')){
  if(!body.ad_id||!body.ad_token)return json({error:'Envie o pedido de anúncio primeiro.'},400);
  const {data:ad}=await client.from('ad_requests').select('id,plano,email,management_token_hash').eq('id',body.ad_id).maybeSingle();
  if(!ad||ad.management_token_hash!==await hash(body.ad_token)||body.email!==ad.email||body.product!==`ad_${ad.plano}`)return json({error:'Pedido inválido.'},403);
  const plan=AD_PLANS[ad.plano as 'basico'|'premium'];if(!plan.dias||plan.dias<=0)return json({error:'Prazo de anúncio ainda não definido.'},400);
 }
 const origin=configuredOrigin(body.origin??req.headers.get('origin')),token=crypto.randomUUID(),id=crypto.randomUUID();
 const {error:insertError}=await client.from('payments').insert({id,email:body.email,amount,product:body.product,origin,access_token_hash:await hash(token),ad_id:body.ad_id??null});
 if(insertError)throw new Error('Não foi possível registrar a compra.');
 const {error:termsError}=await client.from('terms_acceptances').insert({payment_id:id,email:body.email,plano:body.product,terms_version:TERMS_VERSION,...metadata(req)});if(termsError)throw new Error('Não foi possível registrar o aceite.');
 const url=Deno.env.get('SUPABASE_URL');if(!url)throw new Error('Pagamento temporariamente indisponível.');
 const returnUrl=`${origin}${successPath(body.product)}?purchase=${id}&token=${token}`;
 const pref=await provider('checkout/preferences',{method:'POST',headers:{'X-Idempotency-Key':`preference-${id}-1`},body:JSON.stringify({items:[{id:body.product,title:body.product==='news'?'TV Oculta — Acesso às notícias exclusivas':`Mente de Empreendedor — ${body.product}`,quantity:1,unit_price:amount,currency_id:'BRL'}],payer:{email:body.email},back_urls:{success:returnUrl,pending:returnUrl,failure:origin},auto_return:'approved',notification_url:`${url}/functions/v1/mercadopago-webhook`,external_reference:id,metadata:{purchase_id:id},payment_methods:{installments:1}})});
 const {error}=await client.from('payments').update({mercadopago_preference_id:pref.id}).eq('id',id);if(error)throw new Error('Não foi possível vincular a compra.');
 return json({init_point:pref.init_point,preference_id:pref.id,purchase:id,token,amount});
}
export async function syncPayment(paymentId:string){
 if(!/^\d{1,30}$/.test(paymentId))throw new Error('Pagamento inválido');
 const payment=await provider(`v1/payments/${paymentId}`),client=db();
 let record=null;
 if(/^[0-9a-f-]{36}$/i.test(String(payment.external_reference??''))){const result=await client.from('payments').select('*').eq('id',payment.external_reference).maybeSingle();record=result.data;}
 if(!record){
  let preferenceId=payment.preference_id;
  if(!preferenceId&&payment.order?.id&&/^\d+$/.test(String(payment.order.id))){const order=await provider(`merchant_orders/${payment.order.id}`);preferenceId=order.preference_id;}
  if(preferenceId){const result=await client.from('payments').select('*').eq('mercadopago_preference_id',preferenceId).maybeSingle();record=result.data;}
  if(!record)return {payment,record:null};
  // Legacy rows may contain the old default rather than the actual contracted preference price.
  if(!record.access_token_hash){
   const preference=await provider(`checkout/preferences/${record.mercadopago_preference_id}`);
   const amount=(preference.items??[]).reduce((total:number,item:{unit_price:number;quantity:number;currency_id:string})=>item.currency_id==='BRL'?total+Number(item.unit_price)*Number(item.quantity):NaN,0);
   if(!Number.isFinite(amount)||amount<=0)return {payment,record:null};
   record={...record,amount};
  }
 }
 const approved=verifiedAmount(Number(record.amount),payment);
 let status=payment.status==='approved'&&!approved?'amount_mismatch':payment.status;
 // Failed retry attempts cannot revoke another approved payment; refunds only affect the bound payment.
 if(record.status==='approved'&&record.mercadopago_payment_id!==paymentId&&status!=='approved')return {payment,record};
 const oldStatus=record.status;
 const {data:updated,error}=await client.from('payments').update({status,amount:record.amount,mercadopago_payment_id:paymentId}).eq('id',record.id).eq('status',oldStatus).select('*').maybeSingle();
 if(error)throw new Error('Falha ao atualizar pagamento');
 if(!updated){const {data:current}=await client.from('payments').select('*').eq('id',record.id).single();return {payment,record:current};}
 if(updated.ad_id){const adPlan=AD_PLANS[updated.product==='ad_premium'?'premium':'basico'];const {error:adError}=await client.from('ad_requests').update({payment_status:status,...(status==='approved'&&adPlan.dias?{contracted_days:adPlan.dias}:{})}).eq('id',updated.ad_id);if(adError)throw new Error('Falha ao atualizar anúncio');}
 return {payment,record:updated};
}
export async function confirmPurchase(purchase:string){
 const results=await provider(`v1/payments/search?external_reference=${encodeURIComponent(purchase)}&sort=date_created&criteria=desc&limit=10`);
 for(const payment of results.results??[]){await syncPayment(String(payment.id));}
 return db().from('payments').select('*').eq('id',purchase).single();
}
export async function deliverPaymentEmail(record:Record<string,any>){
 if(record.status!=='approved'||record.email_sent)return;
 const client=db(),key=Deno.env.get('RESEND_API_KEY');if(!key)throw new Error('Envio de e-mail indisponível');
 const isEvent=['acesso','empreendedor','vip'].includes(record.product),isAd=record.product?.startsWith('ad_');
 let link=`${configuredOrigin(record.origin)}/obrigado`;
 if(isEvent){
  // A stable delivery token makes Resend retries idempotent without storing the token itself.
  const secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');if(!secret)throw new Error('Serviço indisponível');
  const digest=await hash(`${secret}:event-email:${record.id}`);
  const token=`${digest.slice(0,8)}-${digest.slice(8,12)}-4${digest.slice(13,16)}-a${digest.slice(17,20)}-${digest.slice(20,32)}`;
  const {error}=await client.from('payments').update({email_access_token_hash:await hash(token)}).eq('id',record.id);if(error)throw new Error('Falha ao preparar acesso');
  link=`${configuredOrigin(record.origin)}/acesso-confirmado?purchase=${record.id}&token=${token}`;
 }else if(isAd)link=`${configuredOrigin(record.origin)}/anuncio-enviado`;
 const title=isEvent?'Seu acesso ao Mente de Empreendedor':isAd?'Pagamento do anúncio confirmado':'Seu Dossiê Secreto chegou';
 const description=isEvent?'Acesse seus vídeos de boas-vindas, o canal e os cursos.':isAd?'Seu anúncio aguarda aprovação manual. O pagamento não publica automaticamente.':'Seu acesso às notícias e aos dossiês foi liberado.';
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json','Idempotency-Key':`payment-${record.mercadopago_payment_id}`},body:JSON.stringify({from:EMAIL_FROM,to:[record.email],subject:`[Acesso Liberado] ${title}`,html:`<h1>Pagamento confirmado!</h1><p>Valor: R$ ${Number(record.amount).toFixed(2).replace('.',',')}.</p><p>${description}</p><p><a href="${link}">Acessar</a></p>`})});
 if(!response.ok){const detail=await response.text();console.error('Resend failed',response.status,detail);throw new Error('Pagamento confirmado; e-mail aguardando reenvio.');}
 const {error}=await client.from('payments').update({email_sent:true}).eq('id',record.id);if(error)throw new Error('Falha ao registrar entrega');
}
