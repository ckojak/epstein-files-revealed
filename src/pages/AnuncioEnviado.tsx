import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
export default function AnuncioEnviado(){return <div className="event-theme flex min-h-screen items-center justify-center bg-background px-5 text-foreground"><main className="max-w-lg text-center"><CheckCircle2 className="mx-auto mb-5 h-12 w-12 text-primary"/><h1 className="event-heading text-4xl">Pedido recebido</h1><p className="my-6 text-sm leading-7 text-muted-foreground">Seu pedido está em análise. O anúncio só será exibido após confirmação do pagamento, aprovação manual e início do período contratado.</p><Button asChild><Link to="/">Voltar ao evento</Link></Button></main></div>;}
