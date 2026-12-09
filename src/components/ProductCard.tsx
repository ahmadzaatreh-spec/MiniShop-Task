import { Link } from "react-router-dom";

import Button from "./shared/Button";
import { getPrice, formatPrice } from "../utils/price";

import type { Product } from "../types";

type ProductCardProps = {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
};

export default function ProductCard({
  product,
  quantity,
  onAdd
}: ProductCardProps) {
  const inCart = quantity > 0;
  const outOfStock = product.stock <= 0;

  return (
    <article
      className="product-card"
      aria-labelledby={`product-title-${product.id}`}
    >
      <Link
        to={`/products/${product.id}`}
        className={`product-image ${product.category}`}
        aria-label={`View ${product.title}`}
      >
        {product.discountPercentage > 0 && (
          <span className="discount-badge">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          width={300}
          height={300}
        />
      </Link>

      <div className="product-content">
        <span className="category-label">
          {product.category}
        </span>

        <h3 id={`product-title-${product.id}`}>
          <Link to={`/products/${product.id}`}>
            {product.title}
          </Link>
        </h3>

        <div className="price-row">
          <div className="prices">
            <strong>
              <span className="sr-only">
                Current price:{" "}
              </span>

              {formatPrice(getPrice(product))}
            </strong>

            {product.discountPercentage > 0 && (
              <del>
                <span className="sr-only">
                  Original price:{" "}
                </span>

                {formatPrice(product.price)}
              </del>
            )}
          </div>

          <span className="rating">
            <span aria-hidden="true">★ </span>

            <span className="sr-only">
              Rated{" "}
            </span>

            {product.rating.toFixed(1)}

            <span className="sr-only">
              {" "}out of 5
            </span>
          </span>
        </div>

        <Button
          className={`add-button ${
            inCart ? "in-cart" : ""
          }`}
          disabled={inCart || outOfStock}
          onClick={() => onAdd(product)}
          aria-label={
            inCart
              ? `${product.title}, ${quantity} in cart`
              : outOfStock
                ? `${product.title} is out of stock`
                : `Add ${product.title} to cart`
          }
        >
          {inCart
            ? `In cart · ${quantity}`
            : outOfStock
              ? "Out of stock"
              : "Add to cart"}
        </Button>
      </div>
    </article>
  );
}