import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductDetails from "../components/ProductDetails";

import { getProductById } from "../api/products.api";

import type { Product, Status } from "../types";

export default function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const productId = Number(id);

    setProduct(null);
    setStatus("loading");

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      setStatus("error");
      return;
    }

    async function loadProduct() {
      try {
        const result = await getProductById(
          productId,
          signal
        );

        if (signal.aborted) return;

        setProduct(result);
        setStatus("success");
      } catch {
        if (signal.aborted) return;

        setStatus("error");
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [id, retryCount]);

  useEffect(() => {
    document.title = product
      ? `${product.title} | MiniShop`
      : "Product details | MiniShop";
  }, [product]);

  function retry() {
    setRetryCount(previous => previous + 1);
  }

  return (
    <>
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to product details
      </a>

      <ProductDetails
        product={product}
        status={status}
        onRetry={retry}
      />
    </>
  );
}