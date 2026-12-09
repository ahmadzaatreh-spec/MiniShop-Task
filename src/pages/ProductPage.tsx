import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductDetails from "../components/ProductDetails";
import { fetchProductById } from "../api/products.api";

import type { Product, Status } from "../types";

export default function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const productId = Number(id);

    setStatus("loading");
    setProduct(null);

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      setStatus("error");

      return () => controller.abort();
    }

    async function loadProduct() {
      try {
        const data = await fetchProductById(
          productId,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setProduct(data);
          setStatus("success");
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus("error");
        }
      }
    }

    loadProduct();

    return () => controller.abort();
  }, [id, retryCount]);

  useEffect(() => {
    document.title =
      status === "success" && product
        ? `${product.title} | MiniShop`
        : "Product details | MiniShop";
  }, [product, status]);

  function retry() {
    setRetryCount(previous => previous + 1);
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ProductDetails
        product={product}
        status={status}
        onRetry={retry}
      />
    </>
  );
}