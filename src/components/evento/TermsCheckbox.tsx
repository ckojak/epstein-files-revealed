import { Checkbox } from '@/components/ui/checkbox';
import { Link } from 'react-router-dom';
import { useId } from 'react';
export function TermsCheckbox({accepted,onChange,section='servico'}:{accepted:boolean;onChange:(value:boolean)=>void;section?:string}) {
  const id=useId();
  return <div className="flex items-start gap-3 text-left text-sm leading-6"><Checkbox id={id} checked={accepted} onCheckedChange={value=>onChange(value===true)} className="mt-1 shrink-0"/><label htmlFor={id}>Li e aceito os <Link to={`/termos#${section}`} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Termos de Serviço</Link>{section==='anuncios'?' de anúncios':section==='palestrantes'?' de palestrantes':''}.</label></div>;
}
