export type Sponsor = { id?: string; nome: string; instagram: string; url: string; logo?: string; official: boolean; status?: string };
export const SPONSORS: Sponsor[] = [
  { nome: 'TV Oculta', instagram: 'tvoculta', url: 'https://instagram.com/tvoculta', official: true },
  { nome: 'Premier Pass', instagram: 'premierpass.oficial', url: 'https://instagram.com/premierpass.oficial', official: false },
  { nome: 'Kojak Soluções', instagram: 'KojakSolucoes', url: 'https://instagram.com/KojakSolucoes', official: false },
];
