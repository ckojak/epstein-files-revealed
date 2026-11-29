import { useState } from "react";
import { MessageCircle, X, Search, ArrowRight } from "lucide-react";

const TOPICOS = [
  { rotulo: "Ver os planos", chaves: "planos preco valor comprar pagar ingresso", alvo: "#planos" },
  { rotulo: "Palestrantes e convidados", chaves: "palestrantes convidados quem vai", alvo: "#palestrantes" },
  { rotulo: "Divulgar minha empresa", chaves: "divulgar anunciar anuncio empresa marca", alvo: "#divulgue" },
  { rotulo: "Quero ser palestrante", chaves: "palestrante palestrar falar", alvo: "#seja-palestrante" },
  { rotulo: "Patrocinadores", chaves: "patrocinadores parceiros apoio", alvo: "#patrocinadores" },
  { rotulo: "Perguntas frequentes", chaves: "duvidas perguntas faq certificado data quando", alvo: "#faq" },
  { rotulo: "Notícias", chaves: "noticias banco master epstein", alvo: "/noticias" },
];

const limpar = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function FloatingAssistant() {
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState("");

  const termo = limpar(busca);
  const lista = termo
    ? TOPICOS.filter((t) => limpar(`${t.rotulo} ${t.chaves}`).includes(termo))
    : TOPICOS;

  const ir = (alvo: string) => {
    setAberto(false);
    if (alvo.startsWith("#")) {
      document.querySelector(alvo)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.assign(alvo);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {aberto && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm rounded-lg border border-border bg-card p-4 shadow-xl">
          <p className="text-sm font-semibold">Oi! Posso te ajudar?</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Busque ou toque no que você procura no site.</p>
          <div className="mt-3 flex items-center gap-2 rounded-md border border-border px-3">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Ex.: planos, palestrante..."
              aria-label="Buscar no site"
              className="h-10 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <ul className="mt-3 max-h-64 space-y-1 overflow-y-auto">
            {lista.map((t) => (
              <li key={t.alvo}>
                <button
                  type="button"
                  onClick={() => ir(t.alvo)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {t.rotulo}
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                </button>
              </li>
            ))}
            {lista.length === 0 && <li className="px-3 py-2 text-sm text-muted-foreground">Nada encontrado. Tente outra palavra.</li>}
          </ul>
        </div>
      )}
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-label={aberto ? "Fechar ajuda" : "Abrir ajuda"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
      >
        {aberto ? <X className="h-6 w-6" aria-hidden="true" /> : <MessageCircle className="h-6 w-6" aria-hidden="true" />}
      </button>
    </div>
  );
}