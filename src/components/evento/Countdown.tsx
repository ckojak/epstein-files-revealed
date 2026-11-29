import { useEffect,useState } from 'react';
import { EVENT_DATE } from '@/config/site';
export function countdownDays(now: number) { return Math.max(0,Math.ceil((Date.parse(`${EVENT_DATE}T00:00:00-03:00`)-now)/86400000)); }
export function Countdown(){
  const [days,setDays]=useState(()=>countdownDays(Date.now()));
  useEffect(()=>{const timer=setInterval(()=>setDays(countdownDays(Date.now())),60000);return()=>clearInterval(timer);},[]);
  return <div className="my-6 flex flex-wrap items-center gap-3 border-y border-primary/30 py-4 text-sm"><time dateTime={EVENT_DATE} className="font-semibold text-primary">20 de dezembro de 2026</time><span className="text-muted-foreground">· {days>0?`Faltam ${days} dias`:'Chegou a data do encontro'} · Horário a confirmar</span></div>;
}
