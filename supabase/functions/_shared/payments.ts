import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { checkoutSchema } from './validation.ts';
import { TERMS_VERSION, SITE_ORIGIN, AD_PLANS } from './site-config.ts';
import { priceFor, successPath, verifiedAmount } from './event-rules.ts';
export const db = () => {
  const url = Deno.env.get('SUPABASE_URL'); const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new Error('Serviço indisponível');
  return createClient(url, key);
};
export const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
export async function hash(token: string) { return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token)))).map(v => v.toString(16).padStart(2,'0')).join(''); }
export function metadata(req: Request) {
  // Only hosting-provided forwarding headers; never accept IP or timestamp from body.
  const candidate = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  return { ip: /^[\d.a-fA-F:]+$/.test(candidate) ? candidate : null, user_agent: (req.headers.get('user-agent') ?? '').slice(0,1024) };
}
export function safeOrigin(req: Request) {
  const origin = req.headers.get('origin') ?? SITE_ORIGIN;
  const url = new URL(origin);
  if (origin === SITE_ORIGIN || (url.protocol === 'https:' && /^id-preview--337ab29e-8dd1-4fe8-99d1-54f51569f7cc\.lovable\.app$/.test(url.hostname)) || /^http:\/\/localhost:(8080|5173)$/.test(origin)) return origin;
  return SITE_ORIGIN;
}
export async function createPreference(req: Request, input: unknown) {
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) return json({ error: 'Informe e-mail válido e aceite os termos atuais.' },400);
  const body = parsed.data;
  if (body.terms_version !== TERMS_VERSION) return json({ error: 'Releia a versão atual dos termos.' },400);
  const amount = priceFor(body.product);
  if (amount === null || amount <= 0) return json({ error: 'Anúncio disponível apenas sob consulta.' },400);
  const client = db();
  if (body.product.startsWith('ad_')) {
    if (!body.ad_id || !body.ad_token) return json({error:'Envie o pedido de anúncio primeiro.'},400);
    const {data: ad} = await client.from('ad_requests').select('id,plano,email,management_token_hash').eq('id',body.ad_id).maybeSingle();
    if (!ad || ad.management_token_hash !== await hash(body.ad_token) || body.email !== ad.email || body.product !== `ad_${ad.plano}`) return json({error:'Pedido inválido.'},403);
    const plan = AD_PLANS[ad.plano as 'basico'|'premium'];
    if (!plan.dias || plan.dias <= 0) return json({error:'Prazo de anúncio ainda não definido.'},400);
  }
  const origin = safeOrigin(req); const token = crypto.randomUUID(); const id = crypto.randomUUID();
  const {error: insertError} = await client.from('payments').insert({ id, email:body.email, amount, product:body.product, origin, access_token_hash:await hash(token), ad_id:body.ad_id ?? null });
  if (insertError) throw new Error('Não foi possível registrar a compra.');
  const {error: termsError} = await client.from('terms_acceptances').insert({ payment_id:id, email:body.email, plano:body.product, terms_version:TERMS_VERSION,...metadata(req) });
  if (termsError) throw new Error('Não foi possível registrar o aceite.');
  const key = Deno.env.get('MERCADOPAGO_ACCESS_TOKEN'); const url = Deno.env.get('SUPABASE_URL');
  if (!key || !url) throw new Error('Pagamento temporariamente indisponível.');
  const path = successPath(body.product);
  const returnUrl = `${origin}${path}?purchase=${id}&token=${token}`;
  const response = await fetch('https://api.mercadopago.com/checkout/preferences', {method:'POST', headers:{'Content-Type':'application/json',Authorization:`Bearer ${key}`},body:JSON.stringify({items:[{id:body.product,title:body.product === 'news' ? 'TV Oculta — Acesso às notícias exclusivas' : `Mente de Empreendedor — ${body.product}`,quantity:1,unit_price:amount,currency_id:'BRL'}],payer:{email:body.email},back_urls:{success:returnUrl,pending:returnUrl,failure:origin},auto_return:'approved',notification_url:`${url}/functions/v1/mercadopago-webhook`,external_reference:id,metadata:{purchase_id:id},payment_methods:{installments:1}})});
  if (!response.ok) throw new Error('Mercado Pago não conseguiu abrir a compra. Tente novamente.');
  const pref = await response.json();
  const {error} = await client.from('payments').update({mercadopago_preference_id:pref.id}).eq('id',id);
  if (error) throw new Error('Não foi possível vincular a compra.');
  return json({init_point:pref.init_point,preference_id:pref.id,purchase:id,token,amount});
}
export async function syncPayment(paymentId: string) {
  if (!/^\d{1,30}$/.test(paymentId)) throw new Error('Pagamento inválido');
  const key = Deno.env.get('MERCADOPAGO_ACCESS_TOKEN');
  if (!key) throw new Error('Pagamento indisponível');
  const response = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`,{headers:{Authorization:`Bearer ${key}`}});
  if (!response.ok) throw new Error('Pagamento ainda não localizado');
  const payment = await response.json(); const client = db();
  // New records are bound to provider-verified external_reference. Legacy purchases retain their own branch.
  const ref = payment.metadata?.purchase_id ?? payment.external_reference;
  if (!/^[0-9a-f-]{36}$/i.test(String(ref ?? ''))) return {payment, record:null};
  const {data:record} = await client.from('payments').select('*').eq('id',ref).maybeSingle();
  if (!record) return {payment,record:null};
  const approved = verifiedAmount(Number(record.amount),payment);
  const status = payment.status === 'approved' && !approved ? 'amount_mismatch' : payment.status;
  const {error} = await client.from('payments').update({status,mercadopago_payment_id:paymentId}).eq('id',record.id);
  if (error) throw new Error('Falha ao atualizar pagamento');
  if (record.ad_id) await client.from('ad_requests').update({payment_status:status}).eq('id',record.ad_id);
  return {payment,record:{...record,status,mercadopago_payment_id:paymentId}};
}
