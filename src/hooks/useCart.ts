import { useState } from "react";
import useLocalStorage from "./useLocalStorage";

import {
  getSubtotal,
  getDiscounts,
  getTotal
} from "../utils/price";

import type { Product, CartItem } from "../types";

export default function useCart() {
  const [cart, setCart] = useLocalStorage<CartItem[]>(
    "minishop-cart",
    []
  );

  const [isCartOpen, setIsCartOpen] = useState(false);

  function addToCart(product: Product) {
    setCart(previous => {
      const exists = previous.some(
        item => item.product.id === product.id
      );

      if (exists || product.stock <= 0) {
        return previous;
      }

      return [
        ...previous,
        { product, qty: 1 }
      ];
    });
  }

  function changeQuantity(id: number, amount: number) {
    setCart(previous =>
      previous.map(item =>
        item.product.id === id
          ? {
              ...item,
              qty: Math.max(
                1,
                Math.min(
                  item.qty + amount,
                  item.product.stock
                )
              )
            }
          : item
      )
    );
  }

  function increaseQuantity(id: number) {
    changeQuantity(id, 1);
  }

  function decreaseQuantity(id: number) {
    changeQuantity(id, -1);
  }

  function removeFromCart(id: number) {
    setCart(previous =>
      previous.filter(item => item.product.id !== id)
    );
  }

  function clearCart() {
    setCart([]);
  }

  function getQuantity(id: number): number {
    return cart.find(
      item => item.product.id === id
    )?.qty ?? 0;
  }

  function openCart() {
    setIsCartOpen(true);
  }

  function closeCart() {
    setIsCartOpen(false);
  }

  const count = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return {
    cart,
    count,
    subtotal: getSubtotal(cart),
    discounts: getDiscounts(cart),
    total: getTotal(cart),
    isCartOpen,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getQuantity,
    openCart,
    closeCart
  };
}