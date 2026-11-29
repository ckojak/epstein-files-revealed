// Shared by the website and checkout: edit these values in one place.
export const EVENT_DATE = '2026-12-20'; // Date only; no invented start time.
export const TERMS_VERSION = '2026-11-29.v1';
export const NEWS_PRICE = 5;
export const EVENT_PRICES = { acesso: 97, empreendedor: 180, vip: 290 } as const;
export const ADMIN_EMAIL = 'bmw.kojak@gmail.com';
export const AD_PLANS = {
  basico: { nome: 'Básico', valor: null as number | null, dias: null as number | null }, // TODO: preço e prazo de exibição.
  premium: { nome: 'Premium', valor: null as number | null, dias: null as number | null }, // TODO: preço e prazo de exibição.
};
export const SITE_ORIGIN = 'https://mente-empreendedora-vip.lovable.app';
export const SKILLLINK_URL: string = ''; // TODO: URL oficial dos cursos contratados da SkillLink.
export const ACCESS_VIDEOS: string[] = ['', '']; // TODO: URLs HTTPS de dois vídeos de 1 minuto.
export const COURSE_CARDS: { titulo: string; descricao: string; url?: string }[] = []; // TODO: títulos reais, descrições e URLs dos cursos SkillLink.
export const LEGAL = { organizador: 'Network Gestões e Negócios', documento: '', endereco: '', email: '' }; // TODO: CNPJ/CPF, endereço e contato para suporte/LGPD/reembolso.
export const AD_CONTACT_URL = 'https://wa.me/?text='; // TODO: inserir número oficial entre / e ?; padrão permite escolher contato, sem número inventado.
