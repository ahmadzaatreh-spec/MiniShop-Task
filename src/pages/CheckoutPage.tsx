import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import CheckoutForm from "../components/CheckoutForm";
import OrderConfirmation from "../components/OrderConfirmation";

import { useCartContext } from "../context/CartContext";
import useCheckout from "../hooks/useCheckout";

import { getPrice, formatPrice } from "../utils/price";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const cart = useCartContext();
  
  const checkout = useCheckout(
    cart.cart,
    cart.clearCart
  );

  useEffect(() => {
    document.title = "Checkout | MiniShop";
  }, []);

  function handleContinueShopping() {
    checkout.resetCheckout();
    navigate("/", { replace: true });
  }

  if (cart.cart.length === 0 && !checkout.order) {
    return (
      <main className="checkout-page">
        <Link to="/" className="logo">
          Mini<span>Shop</span>
        </Link>

        <section className="status-panel">
          <h1>Your cart is empty</h1>

          <p>
            Add products before proceeding to checkout.
          </p>

          <Link to="/" className="outline-button">
            Continue shopping
          </Link>
        </section>
      </main>
    );
  }

  const items = checkout.order?.items ?? cart.cart;

  const subtotal =
    checkout.order?.subtotal ?? cart.subtotal;

  const discounts =
    checkout.order?.discounts ?? cart.discounts;

  const total =
    checkout.order?.total ?? cart.total;

  return (
    <main className="checkout-page">
      <header className="header">
        <Link to="/" className="logo">
          Mini<span>Shop</span>
        </Link>
      </header>

      <Link to="/" className="back-button">
        ← Back to shop
      </Link>

      <h1>Checkout</h1>

      <div className="checkout-layout">
        <section
          className="checkout-card"
          aria-labelledby="delivery-heading"
        >
          <h2 id="delivery-heading">
            Delivery information
          </h2>

          <p className="checkout-description">
            All fields are required.
          </p>

          <CheckoutForm
            details={checkout.details}
            errors={checkout.errors}
            touched={checkout.touched}
            isValid={checkout.isValid}
            total={total}
            onChange={checkout.updateField}
            onBlur={checkout.touchField}
            onSubmit={checkout.placeOrder}
          />
        </section>

        <aside
          className="checkout-summary"
          aria-labelledby="order-summary-heading"
        >
          <h2 id="order-summary-heading">
            Order summary
          </h2>

          <div className="checkout-items">
            {items.map(item => (
              <article
                className="cart-item"
                key={item.product.id}
              >
                <img
                  className={item.product.category}
                  src={item.product.thumbnail}
                  alt=""
                  width={48}
                  height={48}
                />

                <div className="cart-item-info">
                  <h3>{item.product.title}</h3>

                  <p>Quantity: {item.qty}</p>
                </div>

                <strong>
                  {formatPrice(
                    getPrice(item.product) * item.qty
                  )}
                </strong>
              </article>
            ))}
          </div>

          <div className="cart-summary">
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
          </div>
        </aside>
      </div>

      {checkout.order && (
        <OrderConfirmation
          order={checkout.order}
          onContinue={handleContinueShopping}
        />
      )}
    </main>
  );
}