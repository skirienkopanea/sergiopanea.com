// Languages: Spanish is the default, English is one tap away.
//
// Spanish pages have Spanish URLs (/recursos, /sobre-mi). English pages keep the URLs they always
// had (/resources, /about), so links already shared on LinkedIn keep working. Only the home page
// changed: / is Spanish and /en is English.
//
// The language switcher and the hreflang tags read this list. A page that isn't here is treated as
// English, and its switcher goes to the closest Spanish page (see `closest`).

export type Lang = 'es' | 'en';

const PAGES: [es: string, en: string][] = [
  ['/', '/en'],
  ['/sobre-mi', '/about'],
  ['/recursos', '/resources'],
  ['/recursos/consejos', '/resources/tips'],
  ['/recursos/chuleta', '/resources/cheat-sheet'],
  ['/recursos/skills', '/resources/skills'],
  ['/recursos/agentes', '/resources/agents'],
  ['/recursos/prompts', '/resources/prompts'],
  ['/recursos/ejemplos', '/resources/examples'],
  ['/recursos/resumen-matinal', '/resources/morning-brief'],
  ['/boletin', '/newsletter'],
  ['/boletin/bienvenida', '/newsletter/welcome'],
  ['/aviso-legal', '/legal-notice'],
  ['/privacidad', '/privacy'],
  ['/politica-de-cookies', '/cookies'],
  // tips
  ['/recursos/consejos/pide-como-un-jefe', '/resources/tips/prompt-like-a-manager'],
  ['/recursos/consejos/deja-que-claude-te-entreviste', '/resources/tips/let-claude-interview-you'],
  ['/recursos/consejos/tu-agente-de-marketing-no-es-un-agente', '/resources/tips/your-marketing-agent-isnt-an-agent'],
  ['/recursos/consejos/ese-pack-de-skills-puede-ser-un-troyano', '/resources/tips/that-free-skill-pack-might-be-a-trojan'],
  ['/recursos/consejos/corrige-el-prompt-no-la-respuesta', '/resources/tips/fix-the-prompt-not-the-answer'],
  ['/recursos/consejos/deja-de-presentarte-cada-vez', '/resources/tips/stop-explaining-yourself'],
  ['/recursos/consejos/no-necesitas-un-panel-lleno-de-minions', '/resources/tips/you-dont-need-a-dashboard-of-minions'],
  ['/recursos/consejos/deja-de-vivir-en-un-chat-interminable', '/resources/tips/stop-living-in-one-long-chat'],
  ['/recursos/consejos/deja-de-jugar-a-los-sims-con-tus-agentes', '/resources/tips/stop-playing-the-sims-with-your-ai-agents'],
  ['/recursos/consejos/dale-a-claude-la-grabacion-no-tu-descripcion', '/resources/tips/give-claude-the-recording-not-your-description'],
  ['/recursos/consejos/deja-de-mudar-tus-proyectos-con-cada-modelo-nuevo', '/resources/tips/stop-moving-your-projects-to-every-new-model'],
];

const toEn = new Map(PAGES);
const toEs = new Map(PAGES.map(([es, en]) => [en, es]));

export const cleanPath = (path: string) => path.replace(/\/$/, '') || '/';

const closest = (path: string) =>
  path.startsWith('/resources/tips') ? '/recursos/consejos' : path.startsWith('/newsletter') ? '/boletin' : '/';

/** Language of a page, the same page in both languages, and whether both really exist. */
export function pageLanguages(rawPath: string) {
  const path = cleanPath(rawPath);
  if (toEn.has(path)) return { lang: 'es' as Lang, es: path, en: toEn.get(path)!, paired: true };
  if (toEs.has(path)) return { lang: 'en' as Lang, es: toEs.get(path)!, en: path, paired: true };
  if (path === '/404') return { lang: 'es' as Lang, es: '/', en: '/en', paired: false };
  return { lang: 'en' as Lang, es: closest(path), en: path, paired: false };
}

export const hasSpanish = (path: string) => toEs.has(cleanPath(path));

export const WORKSHOPS = { es: 'https://workshops.sergiopanea.com/es/', en: 'https://workshops.sergiopanea.com/en/' };
export const COURSE = { es: 'https://workshops.sergiopanea.com/es/agentes-ia/', en: 'https://workshops.sergiopanea.com/en/ai-agents/' };
export const NEWSLETTER = { es: 'Newsletter en una botella', en: 'Newsletter in a bottle' };
