import fs from 'node:fs';
import path from 'node:path';

const cache = new Map<string, Set<string>>();
export function publishedRoutes(language: string, version: string) {
  const key = `${language}/${version}`;
  if (cache.has(key)) return cache.get(key)!;
  const root = path.resolve('src/content/docs', key);
  const routes = new Set<string>();
  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
        const frontmatter = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
        if (/^(?:draft:\s*true|pagefind:\s*false)/m.test(frontmatter)) continue;
        const slug = frontmatter.match(/^slug:\s*"([^"]*)"/m)?.[1];
        if (slug !== undefined) routes.add(slug);
      }
    }
  }
  walk(root);
  cache.set(key, routes);
  return routes;
}
