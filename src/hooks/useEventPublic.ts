import { useQuery } from '@tanstack/react-query';
import { eventApi } from '@/lib/event-api';
import { type Sponsor } from '@/config/sponsors';
export type PublicSpeaker={id:string;nome:string;tema:string;bio:string;instagram:string;photo:string;duracao:string};
export type PublicAd={id:string;empresa:string;plano:'basico'|'premium';url:string;media:string};
export function useEventPublic(){return useQuery({queryKey:['event-public'],queryFn:()=>eventApi<{speakers:PublicSpeaker[];ads:PublicAd[];sponsors:Sponsor[]}>('public'),staleTime:30000,refetchInterval:240000});}
