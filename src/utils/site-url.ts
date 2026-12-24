import { publishReference } from '../../tools/lib/published-routes.mjs';
/** 将源文档地址转换为统一站点的公开地址。 */
export function withSiteBase(url?: string): string | undefined {
  return url ? publishReference(url, import.meta.env.BASE_URL.replace(/\/$/, '')) : url;
}
