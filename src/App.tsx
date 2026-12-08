import { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useLocation,
  Link
} from "react-router-dom";

import type {
  Product,
  CartItem,
  SortOrder,
  Status
} from "./types";

import { fetchProducts, fetchProductById } from "./productService";

import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import ProductDetails from "./components/ProductDetails";
import StatusMessage from "./components/StatusMessage";

import "./index.css";

function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setStatus("loading");

    fetchProducts(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setProducts(data);
          setStatus("success");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [retry]);

  return {
    products,
    status,
    retry: () => setRetry((value) => value + 1)
  };
}

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.error("Unable to save cart");
    }
  }, [key, value]);

  return [value, setValue] as const;
}

function getPrice(product: Product): number {
  return Math.round(
    product.price * (1 - product.discountPercentage / 100) * 100
  ) / 100;
}

function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setStatus("loading");

    fetchProductById(Number(id), controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setProduct(data);
          setStatus("success");
          document.title = `${data.title} · Mini Shop`;
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [id, retry]);

  return (
    <ProductDetails
      product={product}
      status={status}
      onRetry={() => setRetry((value) => value + 1)}
    />
  );
}

function Shop() {
  const location = useLocation();
  const { products, status, retry } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortOrder>("price-asc");

  const [cart, setCart] = useLocalStorage<CartItem[]>(
    "minishop-cart",
    []
  );

  const [cartOpen, setCartOpen] = useState(false);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category))
  ];

  const query = search.trim().toLowerCase();

  const visibleProducts = products
    .filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        (product.brand || "").toLowerCase().includes(query);

      const matchesCategory =
        category === "all" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "price-asc") {
        return getPrice(a) - getPrice(b);
      }

      if (sort === "price-desc") {
        return getPrice(b) - getPrice(a);
      }

      return b.rating - a.rating;
    });

  const count = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + getPrice(item.product) * item.qty,
    0
  );

  const discounts = subtotal - total;

  useEffect(() => {
    if (location.pathname === "/") {
      document.title = count > 0
        ? `(${count}) Mini Shop`
        : "Mini Shop";
    }
  }, [count, location.pathname]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCartOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function getQuantity(id: number): number {
    return cart.find((item) => item.product.id === id)?.qty ?? 0;
  }

  function addToCart(product: Product) {
    if (product.stock <= 0) return;

    setCart((previous) => {
      const exists = previous.some(
        (item) => item.product.id === product.id
      );

      if (exists) return previous;

      return [...previous, { product, qty: 1 }];
    });
  }

  function changeQuantity(id: number, amount: number) {
    setCart((previous) =>
      previous.map((item) =>
        item.product.id === id
          ? {
              ...item,
              qty: Math.max(
                1,
                Math.min(item.qty + amount, item.product.stock)
              )
            }
          : item
      )
    );
  }

  function removeFromCart(id: number) {
    setCart((previous) =>
      previous.filter((item) => item.product.id !== id)
    );
  }

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setSort("price-asc");
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className={`shop-layout ${cartOpen ? "cart-open" : ""}`}>
            <main className="shop-content">
              <header className="header">
                <h1 className="logo">
                  Mini<span>Shop</span>
                </h1>

                <input
                  className="search-input"
                  type="search"
                  placeholder="Search products..."
                  aria-label="Search products"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <button
                  className="cart-button"
                  onClick={() => setCartOpen(true)}
                >
                  Cart <span>{count}</span>
                </button>
              </header>

              <div className="toolbar">
                <div className="categories">
                  {categories.map((item) => (
                    <button
                      key={item}
                      className={category === item ? "active" : ""}
                      aria-pressed={category === item}
                      onClick={() => setCategory(item)}
                    >
                      {item === "all" ? "All" : item}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOrder)}
                >
                  <option value="price-asc">
                    Sort: Price low → high
                  </option>

                  <option value="price-desc">
                    Sort: Price high → low
                  </option>

                  <option value="rating">
                    Sort: Highest rating
                  </option>
                </select>
              </div>

              {status === "loading" && (
                <StatusMessage status="loading" />
              )}

              {status === "error" && (
                <StatusMessage status="error" onRetry={retry} />
              )}

              {status === "success" && visibleProducts.length === 0 && (
                <StatusMessage
                  status="empty"
                  search={search}
                  category={category}
                  onClear={clearFilters}
                />
              )}

              {status === "success" && visibleProducts.length > 0 && (
                <>
                  <p className="product-count">
                    Showing {visibleProducts.length} of {products.length} products
                  </p>

                  <div className="product-grid">
                    {visibleProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        quantity={getQuantity(product.id)}
                        price={getPrice(product)}
                        onAdd={addToCart}
                      />
                    ))}
                  </div>
                </>
              )}
            </main>

            {cartOpen && (
              <CartDrawer
                cart={cart}
                count={count}
                subtotal={subtotal}
                discounts={discounts}
                total={total}
                getPrice={getPrice}
                onClose={() => setCartOpen(false)}
                onIncrease={(id) => changeQuantity(id, 1)}
                onDecrease={(id) => changeQuantity(id, -1)}
                onRemove={removeFromCart}
              />
            )}
          </div>
        }
      />

      <Route
        path="/products/:id"
        element={<ProductPage />}
      />

      <Route
        path="*"
        element={
          <div className="not-found">
            <h1>Page not found</h1>
            <Link to="/">Back to MiniShop</Link>
          </div>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Shop />
    </BrowserRouter>
  );
}

export default App;