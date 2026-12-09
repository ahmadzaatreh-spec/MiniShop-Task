import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

import { PAGE_SIZE } from "../api/products.api";

import type { Product } from "../types";

type ProductGridProps = {
  products: Product[];
  total: number;
  currentPage: number;
  totalPages: number;
  getQuantity: (id: number) => number;
  onAdd: (product: Product) => void;
  onPageChange: (page: number) => void;
};

export default function ProductGrid({
  products,
  total,
  currentPage,
  totalPages,
  getQuantity,
  onAdd,
  onPageChange
}: ProductGridProps) {
  const firstProduct =
    total === 0
      ? 0
      : (currentPage - 1) * PAGE_SIZE + 1;

  const lastProduct =
    total === 0
      ? 0
      : Math.min(
          firstProduct + products.length - 1,
          total
        );

  return (
    <section aria-labelledby="products-heading">
      <h2
        id="products-heading"
        className="sr-only"
      >
        Products
      </h2>

      <p className="product-count" role="status">
        Showing {firstProduct}–{lastProduct} of{" "}
        {total} products
      </p>

      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={getQuantity(product.id)}
            onAdd={onAdd}
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </section>
  );
}