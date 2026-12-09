import Button from "./shared/Button";
import { getPrice, formatPrice } from "../utils/price";

import type { CartItem } from "../types";

type CartItemRowProps = {
  item: CartItem;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function CartItemRow({
  item,
  onIncrease,
  onDecrease,
  onRemove
}: CartItemRowProps) {
  const { product, qty } = item;
  const price = getPrice(product);

  return (
    <article
      className="cart-item"
      aria-labelledby={`cart-item-${product.id}`}
    >
      <img
        className={product.category}
        src={product.thumbnail}
        alt=""
        width={48}
        height={48}
      />

      <div className="cart-item-info">
        <h3 id={`cart-item-${product.id}`}>
          {product.title}
        </h3>

        <p>{formatPrice(price)} each</p>

        <div
          className="quantity-controls"
          role="group"
          aria-label={`Quantity for ${product.title}`}
        >
          <Button
            disabled={qty <= 1}
            onClick={() => onDecrease(product.id)}
            aria-label={`Decrease quantity of ${product.title}`}
          >
            −
          </Button>

          <span role="status">
            <span className="sr-only">Quantity: </span>
            {qty}
          </span>

          <Button
            disabled={qty >= product.stock}
            onClick={() => onIncrease(product.id)}
            aria-label={`Increase quantity of ${product.title}`}
          >
            +
          </Button>
        </div>
      </div>

      <div className="cart-item-price">
        <strong>
          {formatPrice(price * qty)}
        </strong>

        <Button
          className="remove-button"
          onClick={() => onRemove(product.id)}
          aria-label={`Remove ${product.title} from cart`}
        >
          Remove
        </Button>
      </div>
    </article>
  );
}