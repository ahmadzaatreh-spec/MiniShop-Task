export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  thumbnail: string;
  images: string[];
  brand?: string;
  stock: number;
};

export type Category = {
  slug: string;
  name: string;
  url: string;
};

export type CartItem = {
  product: Product;
  qty: number;
};

export type SortOrder =
  | "default"
  | "price-asc"
  | "price-desc"
  | "rating";

export type Status =
  | "loading"
  | "error"
  | "success";

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type ProductFilters = {
  search: string;
  category: string;
  sort: SortOrder;
};

export type CheckoutDetails = {
  fullName: string;
  email: string;
  address: string;
};

export type CheckoutErrors = Partial<
  Record<keyof CheckoutDetails, string>
>;

export type Order = {
  id: string;
  customer: CheckoutDetails;
  items: CartItem[];
  subtotal: number;
  discounts: number;
  total: number;
  createdAt: string;
};