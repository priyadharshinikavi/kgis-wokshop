/**
 * The site is served from a sub-path on GitHub Pages (/kgis-wokshop). Next adds it to
 * links and scripts, but files in /public referenced by string need it added by hand.
 * Empty locally, so `npm run dev` still serves from /.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE_PATH}${path}`;
