const APP_DATA_MARKER = 'window.__APP_DATA__ = ';

export function extractAppData<T = Record<string, unknown>>(html: string): T | null {
  const start = html.indexOf(APP_DATA_MARKER);
  if (start === -1) return null;

  const jsonStart = start + APP_DATA_MARKER.length;
  let depth = 0;
  let inString = false;
  let escape = false;

  for (let i = jsonStart; i < html.length; i++) {
    const ch = html[i];
    if (inString) {
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === '{') depth++;
    if (ch === '}') {
      depth--;
      if (depth === 0) {
        return JSON.parse(html.slice(jsonStart, i + 1)) as T;
      }
    }
  }

  return null;
}

export function parseNavCategories(html: string): { slug: string; name: string }[] {
  const re = /href="(\/shop\/cat\/[^"]+)"[^>]*>([^<]+)</g;
  const map = new Map<string, string>();
  let match: RegExpExecArray | null;

  while ((match = re.exec(html)) !== null) {
    const slug = match[1].replace('/shop/cat/', '');
    const name = match[2].trim();
    if (name && slug) map.set(slug, name);
  }

  return [...map.entries()].map(([slug, name]) => ({ slug, name }));
}

export function stripHtml(html?: string): string {
  if (!html) return '';
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function normalizeImageUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith('//')) return `https:${url}`;
  return url;
}

export function pickImageUrl(preview?: {
  image_url?: string;
  url?: string;
}): string | undefined {
  if (!preview) return undefined;
  return normalizeImageUrl(preview.image_url || (preview.url ? `${preview.url}/original` : undefined));
}

/** Weblium stores UAH amounts in kopiykas (2700 => 27 UAH). */
export function parseMoney(variant?: {
  amount?: number;
  formatted?: { amount?: string; amount_old?: string };
}): { amount: number; formatted: string; oldAmount?: number; oldFormatted?: string } {
  const amount = (variant?.amount ?? 0) / 100;
  const formatted = variant?.formatted?.amount?.trim() || `${amount.toLocaleString('uk-UA')} грн`;

  const oldRaw = variant?.formatted?.amount_old?.replace(/[^\d]/g, '');
  const oldAmount = oldRaw ? Number(oldRaw) : undefined;

  return {
    amount,
    formatted,
    oldAmount: oldAmount && oldAmount > 0 ? oldAmount : undefined,
    oldFormatted: variant?.formatted?.amount_old?.trim(),
  };
}
