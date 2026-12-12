/** Prefix a public asset path with the deploy base (e.g. /animode/ on GitHub Pages). */
export const asset = (p: string): string => import.meta.env.BASE_URL + p.replace(/^\//, '')
