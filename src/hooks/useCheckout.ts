import { useState } from "react";

import {
  validateCheckout,
  isCheckoutValid
} from "../utils/validation";

import {
  getSubtotal,
  getDiscounts,
  getTotal
} from "../utils/price";

import type {
  CheckoutDetails,
  CartItem,
  Order
} from "../types";

const INITIAL_DETAILS: CheckoutDetails = {
  fullName: "",
  email: "",
  address: ""
};

export default function useCheckout(
  cart: CartItem[],
  clearCart: () => void
) {
  const [details, setDetails] =
    useState<CheckoutDetails>(INITIAL_DETAILS);

  const [touched, setTouched] = useState<
    Partial<Record<keyof CheckoutDetails, boolean>>
  >({});

  const [order, setOrder] = useState<Order | null>(null);

  const errors = validateCheckout(details);

  const isValid =
    isCheckoutValid(details) && cart.length > 0;

  function updateField(
    field: keyof CheckoutDetails,
    value: string
  ) {
    setDetails(previous => ({
      ...previous,
      [field]: value
    }));
  }

  function touchField(field: keyof CheckoutDetails) {
    setTouched(previous => ({
      ...previous,
      [field]: true
    }));
  }

  function placeOrder() {
    if (!isValid || order) return;

    const newOrder: Order = {
      id: crypto.randomUUID().slice(0, 8).toUpperCase(),
      customer: {
        fullName: details.fullName.trim(),
        email: details.email.trim(),
        address: details.address.trim()
      },
      items: cart.map(item => ({ ...item })),
      subtotal: getSubtotal(cart),
      discounts: getDiscounts(cart),
      total: getTotal(cart),
      createdAt: new Date().toISOString()
    };

    setOrder(newOrder);
    clearCart();
    setDetails({ ...INITIAL_DETAILS });
    setTouched({});
  }

  function resetCheckout() {
    setOrder(null);
    setDetails({ ...INITIAL_DETAILS });
    setTouched({});
  }

  return {
    details,
    errors,
    touched,
    isValid,
    order,
    updateField,
    touchField,
    placeOrder,
    resetCheckout
  };
}