import {
  createBrowserRouter,
  RouterProvider,
  Link
} from "react-router-dom";

import ShopPage from "../pages/ShopPage";
import ProductPage from "../pages/ProductPage";
import CheckoutPage from "../pages/CheckoutPage";

import { CartProvider } from "../context/CartContext";

function NotFoundPage() {
  return (
    <main className="not-found">
      <h1>404 — Page not found</h1>

      <p>
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="outline-button"
      >
        Back to shop
      </Link>
    </main>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <ShopPage />
  },
  {
    path: "/products/:id",
    element: <ProductPage />
  },
  {
    path: "/checkout",
    element: <CheckoutPage />
  },
  {
    path: "*",
    element: <NotFoundPage />
  }
]);

export default function AppRouter() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}