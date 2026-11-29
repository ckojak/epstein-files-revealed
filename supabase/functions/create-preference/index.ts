import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createPreference,json,ProviderError } from '../_shared/payments.ts';
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:corsHeaders});
 if(req.method!=='POST')return json({error:'Método inválido'},405);
 try{return await createPreference(req,await req.json());}catch(error){return json({error:error instanceof Error?error.message:'Pagamento indisponível'},error instanceof ProviderError?error.status:500);}
});
