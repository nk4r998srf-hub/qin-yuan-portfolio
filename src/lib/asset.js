/**
 * Resolve a path inside /public against Vite's base URL.
 * This lets the site work from a domain root or from a sub-folder
 * (for example, a GitHub Pages project site) without editing data paths.
 */
export function asset(path) {
  const cleanPath = String(path).replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
