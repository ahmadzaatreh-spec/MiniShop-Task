import { Link } from "react-router-dom";
import type { Product } from "../types";

type Props = {
  product: Product;
  quantity: number;
  price: number;
  onAdd: (product: Product) => void;
};

function ProductCard({ product, quantity, price, onAdd }: Props) {
  return (
    <article className="product-card">
      <Link
        to={`/products/${product.id}`}
        className={`product-image ${product.category}`}
      >
        {product.discountPercentage > 0 && (
          <span className="discount-badge">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <img src={product.thumbnail} alt={product.title} />
      </Link>

      <div className="product-content">
        <span className="category-label">
          {product.category}
        </span>

        <Link to={`/products/${product.id}`}>
          <h3>{product.title}</h3>
        </Link>

        <div className="price-row">
          <div className="prices">
            <strong>${price.toFixed(2)}</strong>

            {product.discountPercentage > 0 && (
              <del>${product.price.toFixed(2)}</del>
            )}
          </div>

          <span className="rating">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          className={`add-button ${quantity > 0 ? "in-cart" : ""}`}
          onClick={() => onAdd(product)}
          disabled={quantity > 0 || product.stock <= 0}
        >
          {quantity > 0
            ? `In cart · ${quantity}`
            : product.stock <= 0
              ? "Out of stock"
              : "Add to cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;