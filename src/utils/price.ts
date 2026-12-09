import type { Product, CartItem } from "../types";

export function getPrice(product: Product): number {
  const price =
    product.price * (1 - product.discountPercentage / 100);

  return Math.round(price * 100) / 100;
}

export function getSubtotal(cart: CartItem[]): number {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  return Math.round(subtotal * 100) / 100;
}

export function getTotal(cart: CartItem[]): number {
  const total = cart.reduce(
    (sum, item) => sum + getPrice(item.product) * item.qty,
    0
  );

  return Math.round(total * 100) / 100;
}

export function getDiscounts(cart: CartItem[]): number {
  return Math.round(
    (getSubtotal(cart) - getTotal(cart)) * 100
  ) / 100;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(price);
}