/**
 * Constantes de site partagées entre le runtime navigateur (`useSeo.ts`) et
 * le script de build Node (`vite.config.ts`, génération du sitemap).
 *
 * Un seul et même fichier plutôt que deux copies : un domaine dupliqué finit
 * toujours par diverger le jour où l'un des deux est mis à jour sans l'autre.
 *
 * Deux sources car deux contextes : `process.env.SITE_URL` côté Node (config
 * Vite, pré-rendu SSG), `import.meta.env.VITE_SITE_URL` dans le bundle
 * navigateur (où `process` n'existe pas). Le CI définit les deux.
 */
// Accès par cast : ce fichier est compilé par tsconfig.app (types Vite, sans
// `process`) ET tsconfig.node (types Node, sans `import.meta.env`).
const nodeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
const viteEnv = (import.meta as { env?: Record<string, string | undefined> }).env

export const SITE_URL = (
  nodeEnv?.SITE_URL ||
  viteEnv?.VITE_SITE_URL ||
  'https://faceel-it.fr'
).replace(/\/+$/, '')
