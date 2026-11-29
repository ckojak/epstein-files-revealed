export type Palestrante = {
  nome?: string;
  tema: string;
  descricao: string;
  duracao: string;
  instagram?: string;
};

export type Parceiro = {
  nome: string;
  instagram?: string;
};

export const PALESTRANTES: Palestrante[] = [
  {
    nome: "Celso Menezes",
    tema: "Do Funcionário ao Empresário",
    descricao: "Empresário, mentor empresarial e palestrante",
    duracao: "60 min",
  },
  {
    tema: "Oportunidades digitais",
    descricao: "TikTok, TikTok Shop, aplicativos e assuntos relacionados",
    duracao: "45 min",
  },
];

export const PARCEIROS: Parceiro[] = [
  { nome: "Central Notícias PR" },
  { nome: "TV Oculta" },
];