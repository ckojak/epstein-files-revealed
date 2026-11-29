import { supabase } from '@/integrations/supabase/client';
export async function eventApi<T = Record<string, unknown>>(action: string, body: Record<string, unknown> = {}): Promise<T> {
  const {data,error} = await supabase.functions.invoke('event-api',{body:{...body,action}});
  if(error) {
    let message = 'Não foi possível concluir. Tente novamente.';
    if(error.context instanceof Response) { const details=await error.context.json().catch(()=>null); message=details?.error ?? message; }
    throw new Error(message);
  }
  if(data?.error) throw new Error(data.error);
  return data as T;
}
