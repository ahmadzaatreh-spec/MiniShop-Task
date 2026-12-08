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

export type CartItem = {
  product: Product;
  qty: number;
};

export type SortOrder =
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
};