import { Link } from "react-router-dom";

import StatusMessage from "./StatusMessage";

import { getPrice, formatPrice } from "../utils/price";

import type { Product, Status } from "../types";

type ProductDetailsProps = {
  product: Product | null;
  status: Status;
  onRetry: () => void;
};

export default function ProductDetails({
  product,
  status,
  onRetry
}: ProductDetailsProps) {
  return (
    <main
      id="main-content"
      className="details-page"
      tabIndex={-1}
      aria-busy={status === "loading"}
    >
      <header className="header">
        <Link to="/" className="logo">
          Mini<span>Shop</span>
        </Link>
      </header>

      <Link to="/" className="back-button">
        ← Back to shop
      </Link>

      {status === "loading" && (
        <StatusMessage status="loading" />
      )}

      {status === "error" && (
        <StatusMessage
          status="error"
          onRetry={onRetry}
        />
      )}

      {status === "success" && product && (
        <article className="details-layout">
          <div
            className={`details-image ${product.category}`}
          >
            <img
              src={product.images[0] || product.thumbnail}
              alt={product.title}
            />
          </div>

          <div className="details-info">
            <span className="category-label">
              {product.category}
            </span>

            <h1>{product.title}</h1>

            <div className="details-price">
              <strong>
                {formatPrice(getPrice(product))}
              </strong>

              {product.discountPercentage > 0 && (
                <del>
                  {formatPrice(product.price)}
                </del>
              )}

              <span
                className="rating"
                aria-label={`Rated ${product.rating} out of 5`}
              >
                ★ {product.rating.toFixed(1)}
              </span>
            </div>

            <p>{product.description}</p>

            <div className="specifications">
              <div>
                <span>BRAND</span>
                <strong>
                  {product.brand || "Not specified"}
                </strong>
              </div>

              <div>
                <span>STOCK</span>
                <strong>
                  {product.stock > 0
                    ? `${product.stock} available`
                    : "Out of stock"}
                </strong>
              </div>

              <div>
                <span>CATEGORY</span>
                <strong>{product.category}</strong>
              </div>
            </div>
          </div>
        </article>
      )}
    </main>
  );
}