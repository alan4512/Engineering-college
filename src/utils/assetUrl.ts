/**
 * Turns a path from the JSON data, such as "/images/project-placeholder.svg", into a URL that
 * works under any Vite `base` (for example "/engineering-college/" on GitHub Pages).
 * Absolute URLs (https:, data:) are returned unchanged.
 */
export function assetUrl(path: string): string {
  if (/^[a-z][a-z\d+.-]*:/i.test(path) || path.startsWith('//')) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
