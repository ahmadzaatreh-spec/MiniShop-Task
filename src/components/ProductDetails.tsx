import { Link } from "react-router-dom";
import type { Product, Status } from "../types";
import StatusMessage from "./StatusMessage";

type Props = {
  product: Product | null;
  status: Status;
  onRetry: () => void;
};

function ProductDetails({ product, status, onRetry }: Props) {
  return (
    <main className="details-page">
      <h1 className="logo">
        Mini<span>Shop</span>
      </h1>

      <Link to="/" className="back-button">
        ← Back
      </Link>

      {status === "loading" && (
        <StatusMessage status="loading" />
      )}

      {status === "error" && (
        <StatusMessage status="error" onRetry={onRetry} />
      )}

      {status === "success" && product && (
        <div className="details-layout">
          <div className={`details-image ${product.category}`}>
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
              <strong>${product.price.toFixed(2)}</strong>
              <span className="rating">
                ★ {product.rating.toFixed(1)}
              </span>
            </div>

            <p>{product.description}</p>

            <div className="specifications">
              <div>
                <span>BRAND</span>
                <strong>{product.brand || "Unknown"}</strong>
              </div>

              <div>
                <span>IN STOCK</span>
                <strong>{product.stock}</strong>
              </div>

              <div>
                <span>CATEGORY</span>
                <strong>{product.category}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default ProductDetails;