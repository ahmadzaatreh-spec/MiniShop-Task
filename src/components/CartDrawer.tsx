import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import Button from "./shared/Button";
import CartItemRow from "./CartItemRow";

import { formatPrice } from "../utils/price";
import type { CartItem } from "../types";

type CartDrawerProps = {
  cart: CartItem[];
  count: number;
  subtotal: number;
  discounts: number;
  total: number;
  onClose: () => void;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function CartDrawer({
  cart,
  count,
  subtotal,
  discounts,
  total,
  onClose,
  onIncrease,
  onDecrease,
  onRemove
}: CartDrawerProps) {
  const navigate = useNavigate();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus =
      document.activeElement as HTMLElement | null;

    closeButtonRef.current?.focus();

    return () => {
      if (previousFocus?.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  function handleCheckout() {
    if (cart.length === 0) return;

    onClose();
    navigate("/checkout");
  }

  return (
    <aside
      className="cart-drawer"
      aria-labelledby="cart-heading"
    >
      <header className="cart-header">
        <h2 id="cart-heading">
          Your cart ({count})
        </h2>

        <button
          ref={closeButtonRef}
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Close cart"
        >
          Esc ×
        </button>
      </header>

      <section
        className="cart-items"
        aria-label="Cart items"
      >
        {cart.length === 0 ? (
          <p className="empty-cart" role="status">
            Your cart is empty.
          </p>
        ) : (
          cart.map(item => (
            <CartItemRow
              key={item.product.id}
              item={item}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
            />
          ))
        )}
      </section>

      <section
        className="cart-summary"
        aria-label="Cart summary"
      >
        <div className="summary-row">
          <span>Subtotal</span>
          <strong>{formatPrice(subtotal)}</strong>
        </div>

        <div className="summary-row discounts">
          <span>Discounts</span>
          <strong>−{formatPrice(discounts)}</strong>
        </div>

        <div className="summary-row total">
          <strong>Total</strong>
          <strong>{formatPrice(total)}</strong>
        </div>

        <Button
          className="primary-button"
          disabled={cart.length === 0}
          onClick={handleCheckout}
        >
          Checkout
        </Button>

        <p className="saved-message">
          Cart is saved — it's still here after a refresh
        </p>
      </section>
    </aside>
  );
}