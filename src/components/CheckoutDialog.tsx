import { useEffect, useRef } from "react";

import CheckoutForm from "./CheckoutForm";
import Button from "./shared/Button";

import useCheckout from "../hooks/useCheckout";

import type { CartItem, Order } from "../types";

type CheckoutDialogProps = {
  cart: CartItem[];
  total: number;
  clearCart: () => void;
  onClose: () => void;
  onOrderPlaced: (order: Order) => void;
};

export default function CheckoutDialog({
  cart,
  total,
  clearCart,
  onClose,
  onOrderPlaced
}: CheckoutDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const checkout = useCheckout(cart, clearCart);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.showModal();

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (checkout.order) {
      onOrderPlaced(checkout.order);
    }
  }, [checkout.order, onOrderPlaced]);

  return (
    <dialog
      ref={dialogRef}
      className="checkout-dialog"
      aria-labelledby="checkout-heading"
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
    >
      <header className="checkout-header">
        <h2 id="checkout-heading">
          Checkout
        </h2>

        <Button
          className="close-button"
          onClick={onClose}
          aria-label="Close checkout"
        >
          ×
        </Button>
      </header>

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
    </dialog>
  );
}