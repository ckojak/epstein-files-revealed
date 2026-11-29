import { z } from 'npm:zod@3';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { db, json, hash, metadata, createPreference, syncPayment, confirmPurchase, deliverPaymentEmail } from '../_shared/payments.ts';
import { TERMS_VERSION, ADMIN_EMAIL } from '../_shared/site-config.ts';
import { canPublishAd } from '../_shared/event-rules.ts';
import { adSchema, speakerSchema, uploadSchema, optionalUrl, httpsUrl } from '../_shared/validation.ts';
const bucket = 'event-submissions';
const statusSchema = z.enum(['pendente','aprovado','recusado']);
const asset = async (path: string) => {
  const {data} = await db().storage.from(bucket).createSignedUrl(path,600);
  return data?.signedUrl ?? '';
};
async function admin(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer /i,'');
  if (!token) return null;
  const client = db(); const {data:{user},error} = await client.auth.getUser(token);
  if (error || !user || !user.email_confirmed_at || user.email?.toLowerCase() !== ADMIN_EMAIL) return null;
  const {data:role} = await client.from('user_roles').select('id').eq('user_id',user.id).eq('role','admin').maybeSingle();
  return role ? user : null;
}
async function consumeUpload(id: string, kind: string) {
  const client = db(); const {data:upload} = await client.from('submission_uploads').select('*').eq('id',id).eq('consumed',false).maybeSingle();
  if (!upload || upload.kind !== kind || Date.now()-Date.parse(upload.created_at)>3600000) throw new Error('Arquivo inválido ou expirado. Envie novamente.');
  const {data:file} = await client.storage.from(bucket).download(upload.asset_path);
  if (!file || file.size !== upload.size) throw new Error('O arquivo ainda não foi enviado.');
  const bytes = new Uint8Array(await file.slice(0,32).arrayBuffer());
  const ascii = new TextDecoder().decode(bytes);
  const valid = upload.mime === 'image/jpeg' ? bytes[0]===255 && bytes[1]===216 && bytes[2]===255 : upload.mime === 'image/png' ? bytes[0]===137 && ascii.slice(1,4)==='PNG' : upload.mime === 'image/webp' ? ascii.slice(0,4)==='RIFF' && ascii.slice(8,12)==='WEBP' : upload.mime === 'video/mp4' ? ascii.slice(4,8)==='ftyp' : bytes[0]===26 && bytes[1]===69 && bytes[2]===223 && bytes[3]===163;
  if (!valid) throw new Error('Conteúdo do arquivo incompatível.');
  const {data:claimed,error} = await client.from('submission_uploads').update({consumed:true}).eq('id',id).eq('consumed',false).select('asset_path').maybeSingle();
  if (error || !claimed) throw new Error('Arquivo já utilizado.');
  return upload.asset_path;
}
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok',{headers:corsHeaders});
  try {
    if (req.method !== 'POST') return json({error:'Método inválido'},405);
    const raw = await req.json(); const action = z.string().parse(raw.action); const client = db();
    if (action === 'checkout') return await createPreference(req,raw);
    if (action === 'public') {
      const [{data:speakers},{data:ads},{data:sponsors}] = await Promise.all([
        client.from('speaker_applications').select('id,nome,tema,bio,instagram,asset_path,duracao').eq('status','aprovado'),
        client.from('ad_requests').select('id,empresa,plano,asset_path,destination_url,status,payment_status,starts_at,ends_at').eq('status','aprovado').eq('payment_status','approved'),
        client.from('sponsors').select('id,nome,instagram,url,logo,official,status'),
      ]);
      return json({speakers:await Promise.all((speakers??[]).map(async s=>({...s,photo:await asset(s.asset_path),asset_path:undefined}))),ads:await Promise.all((ads??[]).filter(a=>canPublishAd(a)).map(async a=>({id:a.id,empresa:a.empresa,plano:a.plano,url:a.destination_url,media:await asset(a.asset_path)}))),sponsors:sponsors??[]});
    }
    if (action === 'verify') {
      const input=z.object({purchase:z.string().uuid(),token:z.string().uuid(),payment_id:z.string().regex(/^\d{1,30}$/).optional()}).parse(raw);
      let {data:record}=await client.from('payments').select('*').eq('id',input.purchase).maybeSingle();
      if (!record || ![record.access_token_hash,record.email_access_token_hash].includes(await hash(input.token))) return json({error:'Acesso não autorizado'},403);
      // Return reconciliation works even when Pix supplies no payment_id or the webhook was missed.
      const reconciled=await confirmPurchase(record.id);
      if(reconciled.error || !reconciled.data) throw new Error('Não foi possível verificar a compra.');
      record=reconciled.data;
      try { await deliverPaymentEmail(record); } catch { console.error("Payment approved; email delivery pending."); }
      return json({status:record.status,product:record.product,amount:record.amount,approved:record.status==='approved'});
    }
    if (action === 'upload') {
      const input=uploadSchema.parse(raw);
      if ((input.kind==='photo') !== input.mime.startsWith('image/') || (input.kind==='photo' && input.size>10*1024*1024)) return json({error:'Foto até 10 MB ou vídeo até 50 MB.'},400);
      const id=crypto.randomUUID(),path=crypto.randomUUID();
      const {error}=await client.from('submission_uploads').insert({id,asset_path:path,...input});
      if(error) throw new Error('Falha ao preparar envio');
      const {data,error:uploadError}=await client.storage.from(bucket).createSignedUploadUrl(path,{upsert:false});
      if(uploadError || !data) throw new Error('Falha ao preparar arquivo');
      return json({id,path,token:data.token});
    }
    if (action==='ad' || action==='speaker') {
      const input=action==='ad' ? adSchema.parse(raw) : speakerSchema.parse(raw);
      if(input.terms_version!==TERMS_VERSION) return json({error:'Aceite os termos atuais.'},400);
      const kind=action==='ad' && 'plano' in input && input.plano==='premium'?'video':'photo';
      if(kind==='video' && (!('media_seconds' in input) || !input.media_seconds || input.media_seconds>30)) return json({error:'Vídeo até 30 segundos.'},400);
      const path=await consumeUpload(input.asset_path,kind);
      const {accepted,asset_path,...fields}=input;
      const token=crypto.randomUUID();
      const {data,error}=await client.from(action==='ad'?'ad_requests':'speaker_applications').insert({...fields,asset_path:path,...metadata(req),...(action==='ad'?{management_token_hash:await hash(token)}:{})}).select('id').single();
      if(error) throw new Error('Falha ao enviar inscrição');
      return json({id:data.id,...(action==='ad'?{token}:{})});
    }
    if(action.startsWith('admin')) {
      if(!await admin(req)) return json({error:'Somente o administrador autorizado pode acessar.'},403);
      if(action==='admin-check') return json({authorized:true});
      if(action==='admin-list') {
        const table=z.enum(['ad_requests','speaker_applications','sponsors']).parse(raw.table);
        const {data,error}=await client.from(table).select('*').order('created_at',{ascending:false});
        if(error) throw new Error('Falha ao carregar registros');
        return json({items:await Promise.all((data??[]).map(async item=>({...item,management_token_hash:undefined,media:item.asset_path?await asset(item.asset_path):undefined})))});
      }
      if(action==='admin-save') {
        const table=z.enum(['ad_requests','speaker_applications','sponsors']).parse(raw.table);
        const id=z.string().uuid().optional().parse(raw.id);
        let patch: Record<string,unknown>;
        if(table==='sponsors') patch=z.object({nome:z.string().trim().min(1).max(120),instagram:z.string().regex(/^@?[\w.]{1,30}$/),url:httpsUrl,logo:optionalUrl,official:z.boolean(),status:statusSchema}).parse(raw.patch);
        else if(table==='speaker_applications') patch=z.object({nome:z.string().trim().min(1).max(120),tema:z.string().trim().min(1).max(200),bio:z.string().trim().min(1).max(300),instagram:z.string().regex(/^@?[\w.]{1,30}$/),duracao:z.string().max(30),status:statusSchema}).parse(raw.patch);
        else {
          patch=z.object({empresa:z.string().trim().min(1).max(120),destination_url:httpsUrl,status:statusSchema,starts_at:z.string().datetime().nullable(),ends_at:z.string().datetime().nullable()}).parse(raw.patch);
          if(patch.status==='aprovado') {
            const {data:ad}=await client.from('ad_requests').select('payment_status,media_seconds,plano,contracted_days').eq('id',id).maybeSingle();
            if(!ad || ad.payment_status!=='approved') return json({error:'Aprovação exige pagamento confirmado pelo Mercado Pago.'},400);
            if(!patch.starts_at || !patch.ends_at || Date.parse(String(patch.ends_at))<=Date.parse(String(patch.starts_at))) return json({error:'Defina um período de exibição válido.'},400);
            const days=(Date.parse(String(patch.ends_at))-Date.parse(String(patch.starts_at)))/86400000;
            if(!ad.contracted_days || days>ad.contracted_days) return json({error:'O período deve respeitar o prazo contratado e pago.'},400);
            patch.video_checked=ad.plano==='premium'?raw.video_checked===true:false;
            // Admin must inspect the submitted clip and verify actual duration before approving.
            if(ad.plano==='premium' && raw.video_checked!==true) return json({error:'Confira o vídeo e confirme duração de até 30 segundos.'},400);
          }
        }
        if(!id && table!=='sponsors') return json({error:'Registro obrigatório.'},400);
        const result=id?await client.from(table).update(patch).eq('id',id):await client.from(table).insert(patch);
        if(result.error) throw new Error('Falha ao salvar');
        return json({saved:true});
      }
    }
    return json({error:'Ação inválida'},400);
  } catch(error) {
    if(error instanceof z.ZodError) return json({error:'Confira os campos e aceite os termos.',details:error.flatten().fieldErrors},400);
    return json({error:error instanceof Error?error.message:'Serviço indisponível'},400);
  }
});
