import type {
  Product,
  ProductVariant,
  ProductImage,
  Category,
  Producer,
  Order,
  OrderItem,
  User,
  TaxClass,
  AffiliateProduct,
  BlogPost
} from "@prisma/client";

// ---------------------------------------------------------------------------
// Extended types with relations
// ---------------------------------------------------------------------------

export type ProductWithRelations = Product & {
  images: ProductImage[];
  variants: ProductVariant[];
  category: Category | null;
  producer: Producer | null;
  taxClass: TaxClass | null;
};

export type ProductCard = Pick<
  Product,
  | "id"
  | "name"
  | "slug"
  | "shortDesc"
  | "priceGross"
  | "compareAtPrice"
  | "productType"
  | "isFeatured"
  | "isBestSeller"
  | "sustainableClaims"
  | "isFood"
  | "euOnlyShipping"
> & {
  images: Pick<ProductImage, "url" | "altText" | "isPrimary">[];
  category: Pick<Category, "name" | "slug"> | null;
};

export type OrderWithItems = Order & {
  items: (OrderItem & { product: Pick<Product, "name" | "slug"> })[];
};

// ---------------------------------------------------------------------------
// Cart (client-side Zustand store shape)
// ---------------------------------------------------------------------------

export interface CartItem {
  productId: string;
  variantId?: string;
  name: string;
  slug: string;
  imageUrl?: string;
  priceGross: number;
  vatRate: number;
  quantity: number;
  productType: string;
  sku?: string;
}

export interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, variantId: string | undefined, qty: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalGross: () => number;
}

// ---------------------------------------------------------------------------
// API response helpers
// ---------------------------------------------------------------------------

export interface ApiSuccess<T = unknown> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  details?: unknown;
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError;

// ---------------------------------------------------------------------------
// Checkout
// ---------------------------------------------------------------------------

export interface CheckoutAddress {
  firstName: string;
  lastName: string;
  company?: string;
  street: string;
  houseNo: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface CheckoutPayload {
  items: CartItem[];
  shippingAddress: CheckoutAddress;
  billingAddress?: CheckoutAddress;
  paymentProvider: "stripe" | "paypal" | "klarna";
  couponCode?: string;
  newsletterConsent: boolean;
}
