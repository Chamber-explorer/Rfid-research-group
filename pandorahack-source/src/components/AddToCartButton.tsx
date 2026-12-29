"use client";

import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/types/product";
import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";

export default function AddToCartButton({
  product,
  size = "md",
}: {
  product: Product;
  size?: "sm" | "md";
}) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const [justAdded, setJustAdded] = useState(false);
  const disabled = product.stockStatus === "out-of-stock";

  function handleClick() {
    if (disabled) return;
    addItem(product, 1);
    setJustAdded(true);
    openCart();
    setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors
        ${size === "sm" ? "px-3 py-2 text-xs" : "px-5 py-3 text-sm"}
        ${
          disabled
            ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            : justAdded
            ? "bg-emerald-600 text-white"
            : "bg-white text-black hover:bg-emerald-400"
        }`}
    >
      {disabled ? (
        "Out of Stock"
      ) : justAdded ? (
        <>
          <Check className="h-4 w-4" /> Added
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" /> Add to Cart
        </>
      )}
    </button>
  );
}
