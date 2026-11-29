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
    nome: "Profissional do mercado digital",
    tema: "TikTok Shop, Mercado Livre, Shopee e Dropship",
    descricao: "Especialista em marketplaces: afiliação, criar loja e primeira venda em cada plataforma",
    duracao: "60 min",
  },
  {
    tema: "Oportunidades digitais",
    descricao: "Do Funcionário ao Empresário: ideias, oportunidades e primeiros passos",
    duracao: "45 min",
  },
];

export const PARCEIROS: Parceiro[] = [
  { nome: "Central Notícias PR", instagram: "centralnoticiaspr" },
  { nome: "TV Oculta", instagram: "tvoculta" },
];