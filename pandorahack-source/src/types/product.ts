export type StockStatus = "in-stock" | "low-stock" | "out-of-stock" | "preorder";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  currency: "USD";
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  stock: number;
  stockStatus: StockStatus;
  isNew?: boolean;
  isPopular?: boolean;
  isFeatured?: boolean;
  tags: string[];
  images: string[]; // placeholder image keys, rendered by PlaceholderImage
  sku: string;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string; // lucide-react icon name
}
