import { useEffect, useRef } from "react";

import Button from "./shared/Button";

import { formatPrice } from "../utils/price";
import type { Order } from "../types";

type OrderConfirmationProps = {
  order: Order;
  onContinue: () => void;
};

export default function OrderConfirmation({
  order,
  onContinue
}: OrderConfirmationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const firstName =
    order.customer.fullName.trim().split(/\s+/)[0];

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow =
      document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    headingRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="confirmation-dialog"
      aria-labelledby="confirmation-heading"
      aria-describedby="confirmation-description"
      onCancel={event => {
        event.preventDefault();
        onContinue();
      }}
    >
      <div className="order-confirmation success-message">
        <div
          className="success-icon"
          aria-hidden="true"
        >
          ✓
        </div>

        <h2
          id="confirmation-heading"
          ref={headingRef}
          tabIndex={-1}
        >
          Thanks, {firstName}!
        </h2>

        <p id="confirmation-description">
          Your order has been placed successfully.
        </p>

        <p className="order-number">
          Order #{order.id}
        </p>

        <p>
          Total: <strong>{formatPrice(order.total)}</strong>
        </p>

        <Button
          className="primary-button"
          onClick={onContinue}
        >
          Continue shopping
        </Button>
      </div>
    </dialog>
  );
}