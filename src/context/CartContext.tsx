import {
  createContext,
  useContext
} from "react";

import type { ReactNode } from "react";

import useCart from "../hooks/useCart";

type CartContextValue = ReturnType<typeof useCart>;

const CartContext =
  createContext<CartContextValue | null>(null);

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({
  children
}: CartProviderProps) {
  const cart = useCart();

  return (
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCartContext must be used inside CartProvider"
    );
  }

  return context;
}