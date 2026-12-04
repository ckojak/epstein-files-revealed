import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AD_CONTACT_URL } from "@/config/site";

const LINK = `${AD_CONTACT_URL}${encodeURIComponent("Oi! Vim pelo site da TV Oculta e quero saber mais.")}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

export function FloatingAssistant() {
  const [balao, setBalao] = useState(false);
  const [fechado, setFechado] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setBalao(true), 2500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-end gap-3">
      {balao && !fechado && (
        <div className="relative mb-2 max-w-[15rem] animate-fade-in rounded-2xl rounded-br-sm border border-border bg-card p-4 pr-10 shadow-xl">
          <a href={LINK} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
            <p className="text-sm font-semibold">Oi! 👋 Posso ajudar?</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Fale com a gente agora no WhatsApp.</p>
          </a>
          <button type="button" onClick={() => setFechado(true)} aria-label="Fechar mensagem" className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
      <a
        href={LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--whatsapp))] text-white shadow-[0_10px_30px_-6px_hsl(var(--whatsapp)/0.7)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[hsl(var(--whatsapp))] opacity-40 motion-reduce:hidden" aria-hidden="true" />
        <WhatsAppIcon className="relative h-8 w-8" />
      </a>
    </div>
  );
}
