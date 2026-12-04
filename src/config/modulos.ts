import { AD_CONTACT_URL } from "./site";

// Link do WhatsApp com mensagem pronta.
// O número é definido em UM lugar só: AD_CONTACT_URL em supabase/functions/_shared/site-config.ts
export const contactUrl = (texto: string) => `${AD_CONTACT_URL}${encodeURIComponent(texto)}`;

export type Modulo = {
  numero: string;
  nome: string;
  resumo: string;
  conteudo: string[];
  /** Link do ingresso na PremierPass. Vazio = botão fica desativado ("Ingressos em breve"). */
  premierPassUrl: string;
};

// Edite aqui os textos de cada módulo e cole o link de cada evento da PremierPass.
export const MODULOS: Modulo[] = [
  {
    numero: "01",
    nome: "Acesso",
    resumo: "Participe do evento online e acompanhe as palestras ao vivo.",
    conteudo: ["Acesso ao evento online", "As duas palestras", "Chat de perguntas", "Certificado digital de participação"],
    // TODO: Cole o link específico do ingresso Acesso (Módulo 1) na PremierPass, não a página inicial.
    premierPassUrl: "",
  },
  {
    numero: "02",
    nome: "Empreendedor",
    resumo: "Tudo do Módulo 1, mais material para colocar o plano em prática.",
    conteudo: [
      "Tudo do Módulo 1",
      "E-book Mente de Empreendedor",
      "Plano de ação empresarial de 30 dias",
      "Material digital de planejamento",
      "Um encontro coletivo de perguntas e respostas (data informada pela organização)",
    ],
    // TODO: Cole o link específico do ingresso Empreendedor (Módulo 2) na PremierPass, não a página inicial.
    premierPassUrl: "",
  },
  {
    numero: "03",
    nome: "VIP Mentoria",
    resumo: "Tudo do Módulo 2, mais mentoria coletiva com profissional do mercado digital.",
    conteudo: [
      "Tudo do Módulo 2",
      "Mentoria coletiva exclusiva com profissional do mercado digital",
      "Orientação para estruturar uma ideia de negócio",
      "Prioridade para perguntas",
      "Grupo exclusivo de acompanhamento por 7 dias",
    ],
    // TODO: Cole o link específico do ingresso VIP Mentoria (Módulo 3) na PremierPass, não a página inicial.
    premierPassUrl: "",
  },
];