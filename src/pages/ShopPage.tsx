import { useEffect } from "react";

import Header from "../components/Header";
import Toolbar from "../components/Toolbar";
import ProductGrid from "../components/ProductGrid";
import StatusMessage from "../components/StatusMessage";
import CartDrawer from "../components/CartDrawer";

import useProducts from "../hooks/useProducts";
import useCategories from "../hooks/useCategories";
import useFilters from "../hooks/useFilters";

import { useCartContext } from "../context/CartContext";

export default function ShopPage() {
  const {
    filters,
    page,
    setPage,
    setSearch,
    setCategory,
    setSort,
    clearFilters,
    hasActiveFilters
  } = useFilters();

  const {
    products,
    total,
    totalPages,
    status,
    retry
  } = useProducts(filters, page);

  const {
    categories,
    status: categoryStatus,
    retry: retryCategories
  } = useCategories();

  const cart = useCartContext();

  const categoryName =
    categories.find(
      category => category.slug === filters.category
    )?.name ?? filters.category;

  useEffect(() => {
    document.title =
      cart.count > 0
        ? `MiniShop (${cart.count})`
        : "MiniShop";
  }, [cart.count]);

  function handlePageChange(nextPage: number) {
    setPage(nextPage);

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }

  return (
    <>
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to products
      </a>

      <div
        className={`shop-layout ${
          cart.isCartOpen ? "cart-open" : ""
        }`}
      >
        <div className="shop-content">
          <Header
            search={filters.search}
            cartCount={cart.count}
            onSearchChange={setSearch}
            onCartOpen={cart.openCart}
          />

          <main
            id="main-content"
            tabIndex={-1}
          >
            <h1 className="sr-only">
              MiniShop products
            </h1>

            <Toolbar
              categories={categories}
              categoryStatus={categoryStatus}
              filters={filters}
              hasActiveFilters={hasActiveFilters}
              onCategoryChange={setCategory}
              onSortChange={setSort}
              onClear={clearFilters}
              onRetryCategories={retryCategories}
            />

            {status === "loading" && (
              <StatusMessage status="loading" />
            )}

            {status === "error" && (
              <StatusMessage
                status="error"
                onRetry={retry}
              />
            )}

            {status === "success" && (
              products.length > 0 ? (
                <ProductGrid
                  products={products}
                  total={total}
                  currentPage={page}
                  totalPages={totalPages}
                  getQuantity={cart.getQuantity}
                  onAdd={cart.addToCart}
                  onPageChange={handlePageChange}
                />
              ) : (
                <StatusMessage
                  status="empty"
                  search={filters.search}
                  category={categoryName}
                  onClear={clearFilters}
                />
              )
            )}
          </main>
        </div>

        {cart.isCartOpen && (
          <CartDrawer
            cart={cart.cart}
            count={cart.count}
            subtotal={cart.subtotal}
            discounts={cart.discounts}
            total={cart.total}
            onClose={cart.closeCart}
            onIncrease={cart.increaseQuantity}
            onDecrease={cart.decreaseQuantity}
            onRemove={cart.removeFromCart}
          />
        )}
      </div>
    </>
  );
}