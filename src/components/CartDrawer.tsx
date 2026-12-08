import type { CartItem, Product } from "../types";

type Props = {
  cart: CartItem[];
  count: number;
  subtotal: number;
  discounts: number;
  total: number;
  getPrice: (product: Product) => number;
  onClose: () => void;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
};

function CartDrawer({
  cart,
  count,
  subtotal,
  discounts,
  total,
  getPrice,
  onClose,
  onIncrease,
  onDecrease,
  onRemove
}: Props) {
  return (
    <aside className="cart-drawer">
      <div className="cart-header">
        <h2>Your cart ({count})</h2>

        <button className="close-button" onClick={onClose}>
          Esc ×
        </button>
      </div>

      <div className="cart-items">
        {cart.length === 0 && (
          <p className="empty-cart">Your cart is empty.</p>
        )}

        {cart.map(({ product, qty }) => (
          <article className="cart-item" key={product.id}>
            <img
              className={product.category}
              src={product.thumbnail}
              alt={product.title}
            />

            <div className="cart-item-info">
              <h3>{product.title}</h3>

              <p>${getPrice(product).toFixed(2)} each</p>

              <div className="quantity-controls">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => onDecrease(product.id)}
                  disabled={qty <= 1}
                >
                  −
                </button>

                <span>{qty}</span>

                <button
                  aria-label="Increase quantity"
                  onClick={() => onIncrease(product.id)}
                  disabled={qty >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            <div className="cart-item-price">
              <strong>
                ${(getPrice(product) * qty).toFixed(2)}
              </strong>

              <button
                className="remove-button"
                onClick={() => onRemove(product.id)}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="summary-row discounts">
          <span>Discounts</span>
          <span>−${discounts.toFixed(2)}</span>
        </div>

        <div className="summary-row total">
          <strong>Total</strong>
          <strong>${total.toFixed(2)}</strong>
        </div>

        <button
          className="primary-button"
          type="button"
          disabled={cart.length === 0}
        >
          Checkout
        </button>

        <p className="saved-message">
          Cart is saved — it's still here after a refresh
        </p>
      </div>
    </aside>
  );
}

export default CartDrawer;