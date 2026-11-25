import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "./ShopView";
import { ProductGridSkeleton } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Shop footwear",
  description: "All footwear in stock at N.D. Footwear, Gurugram. Filter by category, size and price.",
};

export default function ShopPage() {
  return (
    <div className="wrap section">
      <Suspense fallback={<ProductGridSkeleton />}>
        <ShopView />
      </Suspense>
    </div>
  );
}
