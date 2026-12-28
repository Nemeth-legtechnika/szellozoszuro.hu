export const BASE_URL = 'https://szellozoszuro.hu'

const CANONICAL_ALIASES: Record<string, string> = {
  '/terms': '/aszf',
  '/de/terms': '/de/aszf',
}

const stripTrailingSlash = (path: string): string => path.replace(/\/+$/, '') || '/'

/** False for pages that only duplicate another page, such as /terms. */
export const isCanonicalPath = (path: string): boolean =>
  !(stripTrailingSlash(path) in CANONICAL_ALIASES)

/**
 * GitHub Pages serves every prerendered page at its trailing-slash URL and
 * redirects the other form, so canonical URLs must end with a slash.
 */
export const toCanonicalUrl = (path: string): string => {
  const cleanPath = stripTrailingSlash(path)
  const canonicalPath = CANONICAL_ALIASES[cleanPath] ?? cleanPath
  return canonicalPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${canonicalPath}/`
}
