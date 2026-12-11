/** Ścieżka z uwzględnieniem podkatalogu GitHub Pages (import.meta.env.BASE_URL). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}
