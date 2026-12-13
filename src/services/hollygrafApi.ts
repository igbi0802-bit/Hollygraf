import type { Category, ProductDetail, ProductListItem } from '@/types/catalog';
import { clearCache, getCached, setCached } from './cache';
import {
  extractAppData,
  normalizeImageUrl,
  parseMoney,
  parseNavCategories,
  pickImageUrl,
  stripHtml,
} from './webliumParser';

export const BASE_URL = 'https://hollygraf.com.ua';
const PROMO_CATEGORY_SLUG = 'akcijni-propoziciyi';

type WebliumVariant = {
  id: string;
  amount?: number;
  sku?: string;
  formatted?: { amount?: string; amount_old?: string; in_stock?: boolean; available?: boolean };
};

type WebliumProduct = {
  id: string;
  slug: string;
  name: string;
  short_description?: string;
  description?: string;
  preview?: { image_url?: string; url?: string };
  resources?: { url?: string; image_url?: string }[];
  variant?: WebliumVariant;
  variants?: WebliumVariant[];
  categories?: WebliumCategory[];
};

type WebliumCategory = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  preview?: { image_url?: string; url?: string };
  resources?: { url?: string; image_url?: string }[];
};

type CategoryPageData = {
  category?: WebliumCategory;
  products?: WebliumProduct[];
};

type ProductPageData = {
  product?: WebliumProduct;
};

async function fetchHtml(path: string): Promise<string> {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path}`;
  const response = await fetch(url, {
    headers: {
      Accept: 'text/html',
      'Accept-Language': 'uk',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }

  return response.text();
}

function mapCategory(raw: WebliumCategory): Category {
  const imageUrl =
    pickImageUrl(raw.preview) ||
    normalizeImageUrl(raw.resources?.[0]?.url ? `${raw.resources[0].url}/original` : undefined);

  return {
    id: raw.id,
    slug: raw.slug,
    name: raw.name,
    description: stripHtml(raw.description),
    imageUrl,
    path: `/shop/cat/${raw.slug}`,
  };
}

function mapProduct(raw: WebliumProduct, categorySlug?: string): ProductListItem {
  const variant = raw.variant ?? raw.variants?.[0];
  const price = parseMoney(variant);

  return {
    id: raw.id,
    variantId: variant?.id ?? raw.id,
    slug: raw.slug,
    name: raw.name,
    shortDescription: stripHtml(raw.short_description),
    imageUrl: pickImageUrl(raw.preview) || normalizeImageUrl(raw.resources?.[0]?.url),
    price,
    sku: variant?.sku,
    inStock: variant?.formatted?.in_stock ?? variant?.formatted?.available ?? true,
    categorySlug,
  };
}

function mapProductDetail(raw: WebliumProduct): ProductDetail {
  const base = mapProduct(raw);
  const images = [
    pickImageUrl(raw.preview),
    ...(raw.resources?.map((r) => normalizeImageUrl(r.url ? `${r.url}/original` : r.image_url)) ??
      []),
  ].filter((url): url is string => Boolean(url));

  return {
    ...base,
    description: stripHtml(raw.description) || base.shortDescription,
    images: [...new Set(images)],
    categories: (raw.categories ?? []).map(mapCategory),
  };
}

/** Fast: names from site menu only (no extra requests). */
export async function fetchCategoryNavList(): Promise<Category[]> {
  const cacheKey = 'categories:nav';
  const cached = getCached<Category[]>(cacheKey);
  if (cached) return cached;

  const html = await fetchHtml('/');
  const navItems = parseNavCategories(html).filter((item) => item.slug !== PROMO_CATEGORY_SLUG);
  const categories = navItems.map((item) => ({
    id: item.slug,
    slug: item.slug,
    name: item.name,
    path: `/shop/cat/${item.slug}`,
  }));

  setCached(cacheKey, categories);
  return categories;
}

/** Load preview image + description for one category (reuses product cache when present). */
export async function enrichCategory(category: Category): Promise<Category> {
  const cached = getCached<{ category: Category; products: ProductListItem[] }>(
    `category:${category.slug}`,
  );
  if (cached) return cached.category;

  try {
    const detail = await fetchCategory(category.slug);
    return detail.category;
  } catch {
    return category;
  }
}

export async function enrichCategoryList(categories: Category[]): Promise<Category[]> {
  return Promise.all(categories.map((item) => enrichCategory(item)));
}

export function invalidateSiteCache(): void {
  clearCache();
}

export async function fetchCategoryList(refresh = false): Promise<Category[]> {
  if (refresh) {
    invalidateSiteCache();
  }

  const cacheKey = 'categories:list';
  if (!refresh) {
    const cached = getCached<Category[]>(cacheKey);
    if (cached) return cached;
  }

  const nav = await fetchCategoryNavList();
  const categories = await enrichCategoryList(nav);

  setCached(cacheKey, categories);
  return categories;
}

export async function fetchCategory(slug: string): Promise<{
  category: Category;
  products: ProductListItem[];
}> {
  const cacheKey = `category:${slug}`;
  const cached = getCached<{ category: Category; products: ProductListItem[] }>(cacheKey);
  if (cached) return cached;

  const html = await fetchHtml(`/shop/cat/${slug}`);
  const data = extractAppData<CategoryPageData>(html);

  if (!data?.category) {
    throw new Error(`Category not found: ${slug}`);
  }

  const result = {
    category: mapCategory(data.category),
    products: (data.products ?? []).map((product) => mapProduct(product, slug)),
  };

  setCached(cacheKey, result);
  return result;
}

export async function fetchProduct(slug: string): Promise<ProductDetail> {
  const cacheKey = `product:${slug}`;
  const cached = getCached<ProductDetail>(cacheKey);
  if (cached) return cached;

  const html = await fetchHtml(`/shop/${slug}`);
  const data = extractAppData<ProductPageData>(html);

  if (!data?.product) {
    throw new Error(`Product not found: ${slug}`);
  }

  const product = mapProductDetail(data.product);
  setCached(cacheKey, product);
  return product;
}

export async function fetchPromoProducts(): Promise<ProductListItem[]> {
  const cacheKey = 'promo:products';
  const cached = getCached<ProductListItem[]>(cacheKey);
  if (cached) return cached;

  const { products } = await fetchCategory(PROMO_CATEGORY_SLUG);
  setCached(cacheKey, products);
  return products;
}

export function formatPrice(amount: number, locale = 'uk-UA'): string {
  return `${amount.toLocaleString(locale)} грн`;
}
