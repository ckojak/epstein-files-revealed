import { EVENT_PRICES } from "./site";
export const WHATSAPP_GROUP_URL: string = "https://whatsapp.com/channel/0029Vb9LWoCHQbSCEiLpfb2Y";
export const PAGAMENTO_LIBERADO = true;

export const EVENTO_DURACAO = {
  abertura: 10,
  palestra: 60,
  intervalo: 5,
  convidado: 45,
  encerramento: 15,
} as const;

export const PLANOS = [
  {
    numero: "01", produto: "acesso", nome: "Acesso", valor: EVENT_PRICES.acesso,
    beneficios: ["Acesso ao evento online", "As duas palestras", "Chat de perguntas", "Certificado digital de participação"],
  },
  {
    numero: "02", produto: "empreendedor", nome: "Empreendedor", valor: EVENT_PRICES.empreendedor,
    beneficios: ["Tudo do Plano 1", "E-book Mente de Empreendedor", "Plano de ação empresarial de 30 dias", "Material digital de planejamento", "Um encontro coletivo de perguntas e respostas (data informada pela organização)"],
  },
  {
    numero: "03", produto: "vip", nome: "VIP Mentoria", valor: EVENT_PRICES.vip,
    beneficios: ["Tudo do Plano 2", "Mentoria coletiva exclusiva com profissional do mercado digital", "Orientação para estruturar uma ideia de negócio", "Prioridade para perguntas", "Grupo exclusivo de acompanhamento por 7 dias"],
    observacao: "A mentoria é coletiva, não individual. Vagas limitadas à capacidade de atendimento.",
  },
] as const;
