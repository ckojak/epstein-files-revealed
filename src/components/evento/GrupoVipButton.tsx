import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_GROUP_URL } from "@/config/evento";

export function GrupoVipButton({ url = WHATSAPP_GROUP_URL }: { url?: string }) {
  const groupUrl = url.trim();
  const className = "h-auto min-h-14 w-full max-w-sm whitespace-normal px-6 py-4 text-base font-semibold disabled:opacity-80";

  if (!groupUrl) {
    return <Button disabled className={className}><MessageCircle aria-hidden="true" />Link do canal em breve</Button>;
  }

  return (
    <Button asChild className={className}>
      <a href={groupUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden="true" />Entrar no canal do WhatsApp<ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}
