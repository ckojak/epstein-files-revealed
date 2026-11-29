import { ALLOWED_ORIGINS } from './site-config.ts';
export function configuredOrigin(candidate?: string | null) {
  const fallback=ALLOWED_ORIGINS.find(origin=>!origin.includes('id-preview--')) ?? '';
  try {
    const url=new URL(candidate??'');
    const normalized=url.origin;
    // Preview is allowed to call the app; payment return URLs use the published/custom HTTPS host.
    return url.protocol==='https:' && ALLOWED_ORIGINS.includes(normalized) && !url.hostname.startsWith('id-preview--') ? normalized : fallback;
  }catch{return fallback;}
}
