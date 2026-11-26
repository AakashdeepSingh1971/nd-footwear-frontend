"use client";
import Link from "next/link";
import { useApi } from "@/lib/useApi";
import type { Filters, ProductList } from "@/lib/types";
import { ProductCard, ProductGridSkeleton } from "@/components/ProductCard";
import { categoryPath } from "@/lib/urls";

export function ProductStrip({ title, tag }: { title: string; tag: string }) {
  const { data, error, loading } = useApi<ProductList>(`/public/products?tag=${encodeURIComponent(tag)}&limit=8`);
  if (!loading && !error && data && data.items.length === 0) return null;
  return (
    <>
      <div className="section-head">
        <h2>{title}</h2>
        <Link href={`/shop/?tag=${encodeURIComponent(tag)}`}>View all →</Link>
      </div>
      {loading && <ProductGridSkeleton count={4} />}
      {error && <p className="notice">{error}</p>}
      {data && (
        <div className="grid">
          {data.items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}

export function CategoryChips() {
  const { data } = useApi<Filters>("/public/filters");
  return (
    <>
      <div className="section-head">
        <h2>Shop by category</h2>
      </div>
      <div className="chips">
        <Link href="/shop/" className="chip">
          All
        </Link>
        {(data?.categories || []).map((c) => (
          <Link key={c} href={categoryPath(c)} className="chip">
            {c}
          </Link>
        ))}
      </div>
    </>
  );
}
