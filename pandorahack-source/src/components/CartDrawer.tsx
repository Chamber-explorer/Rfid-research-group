"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";
import PlaceholderImage from "./PlaceholderImage";
import { formatPrice } from "@/lib/utils";
import { X, Minus, Plus, Trash2 } from "lucide-react";

export default function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/60" onClick={closeCart} />
      <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-zinc-950">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="text-base font-semibold text-white">Your Cart</h2>
          <button onClick={closeCart} aria-label="Close cart" className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-zinc-500">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-3">
                  <div className="w-16 shrink-0">
                    <PlaceholderImage seed={item.image} aspect="aspect-square" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="text-sm font-medium text-white hover:text-emerald-400 line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-zinc-400">{formatPrice(item.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => setQuantity(item.productId, item.quantity - 1)}
                        className="rounded-md border border-white/10 p-1 text-zinc-400 hover:text-white"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm text-white">{item.quantity}</span>
                      <button
                        onClick={() => setQuantity(item.productId, item.quantity + 1)}
                        className="rounded-md border border-white/10 p-1 text-zinc-400 hover:text-white"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="ml-auto rounded-md p-1 text-zinc-500 hover:text-red-400"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-white/10 px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Subtotal</span>
              <span className="font-semibold text-white">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-zinc-500">Shipping and taxes calculated at checkout.</p>
            <Link
              href="/cart"
              onClick={closeCart}
              className="mt-4 block rounded-lg border border-white/15 px-4 py-2.5 text-center text-sm font-medium text-white hover:border-emerald-500/50"
            >
              View Cart
            </Link>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-2 block rounded-lg bg-white px-4 py-2.5 text-center text-sm font-medium text-black hover:bg-emerald-400"
            >
              Checkout
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
