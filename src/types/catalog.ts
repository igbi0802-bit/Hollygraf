export type Money = {
  amount: number;
  formatted: string;
  oldAmount?: number;
  oldFormatted?: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  imageUrl?: string;
  path: string;
};

export type ProductListItem = {
  id: string;
  variantId: string;
  slug: string;
  name: string;
  shortDescription?: string;
  imageUrl?: string;
  price: Money;
  sku?: string;
  inStock: boolean;
  categorySlug?: string;
};

export type ProductDetail = ProductListItem & {
  description?: string;
  images: string[];
  categories: Category[];
};

export type CartItem = {
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  imageUrl?: string;
  price: Money;
  quantity: number;
  sku?: string;
};

export type OrderStatus = 'pending' | 'submitted' | 'confirmed';

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerCity?: string;
  comment?: string;
  status: OrderStatus;
  dealerId?: string;
};

export type DealerProfile = {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  city: string;
  createdAt: string;
};
