"use client";
import { useEffect, useState } from "react";
import type { ProductCard } from "@/lib/types";
import { addToCart } from "@/lib/store";

// "Add to cart" on a product card. No size yet: the customer picks it in the cart.
export function CardAddButton({ product }: { product: ProductCard }) {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  const own = product.colors[0];
  if (!product.in_stock || product.price_min === null || !own) return null;
  const price = product.price_min;

  return (
    <button
      type="button"
      className="btn card-add"
      onClick={() => {
        addToCart({
          sku: "",
          size: "",
          quantity: 1,
          group_id: product.id, // the card's colour
          name: product.name,
          color: own.color,
          price,
          mrp: product.price_min_mrp,
          image: own.image,
        });
        setAdded(true);
      }}
    >
      {added ? "Added ✓ choose size in cart" : "Add to cart"}
    </button>
  );
}
