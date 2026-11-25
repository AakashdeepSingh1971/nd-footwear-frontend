"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import type { Filters, ProductList } from "@/lib/types";
import { ProductCard, ProductGridSkeleton } from "@/components/ProductCard";

const SORTS = [
  { value: "featured", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "top_selling", label: "Top selling" },
];

const KEYS = ["category", "tag", "size", "q", "sort", "page"] as const;

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const current: Record<string, string> = {};
  for (const k of KEYS) {
    const v = params.get(k);
    if (v) current[k] = v;
  }
  const query = new URLSearchParams({ ...current, limit: "24" }).toString();
  const { data, error, loading } = useApi<ProductList>(`/public/products?${query}`);
  const { data: filters } = useApi<Filters>("/public/filters");

  function update(changes: Record<string, string | null>) {
    const next = new URLSearchParams(current);
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    if (!("page" in changes)) next.delete("page");
    const qs = next.toString();
    router.push(qs ? `/shop/?${qs}` : "/shop/", { scroll: !("page" in changes) ? false : true });
  }

  const toggle = (key: string, value: string) =>
    update({ [key]: current[key]?.toLowerCase() === value.toLowerCase() ? null : value });
  const isOn = (key: string, value: string) => current[key]?.toLowerCase() === value.toLowerCase();

  const heading = current.q
    ? `Results for “${current.q}”`
    : current.tag || current.category || "All footwear";
  const page = Number(current.page || 1);
  const activeCount = ["category", "tag", "size", "q"].filter((k) => current[k]).length;

  return (
    <>
      <div className="shop-top">
        <div>
          <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)" }}>{heading}</h1>
          {data && (
            <p className="muted">
              {data.total} {data.total === 1 ? "product" : "products"}
            </p>
          )}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="btn filter-toggle" onClick={() => setFiltersOpen((o) => !o)} aria-expanded={filtersOpen}>
            Filters{activeCount ? ` (${activeCount})` : ""}
          </button>
          <select
            id="sort"
            aria-label="Sort products"
            value={current.sort || "featured"}
            onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="shop-layout">
        <aside className={`filters${filtersOpen ? " open" : ""}`} aria-label="Filters">
          {filters && filters.categories.length > 0 && (
            <div>
              <h3>Category</h3>
              <div className="filter-list">
                {filters.categories.map((c) => (
                  <button key={c} type="button" className="chip" aria-pressed={isOn("category", c)} onClick={() => toggle("category", c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
          {filters && filters.sizes.length > 0 && (
            <div>
              <h3>Size in stock</h3>
              <div className="filter-list">
                {filters.sizes.map((s) => (
                  <button key={s} type="button" className="chip size-chip" aria-pressed={isOn("size", s)} onClick={() => toggle("size", s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {filters && filters.tags.length > 0 && (
            <div>
              <h3>Feature</h3>
              <div className="filter-list">
                {filters.tags.map((t) => (
                  <button key={t} type="button" className="chip" aria-pressed={isOn("tag", t)} onClick={() => toggle("tag", t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
          {activeCount > 0 && (
            <button type="button" className="link-btn" onClick={() => router.push("/shop/")}>
              Clear all filters
            </button>
          )}
        </aside>

        <div>
          {loading && <ProductGridSkeleton />}
          {error && <p className="notice">{error}</p>}
          {data && data.items.length === 0 && (
            <div className="empty">
              <p>No products match these filters.</p>
              <button type="button" className="btn" onClick={() => router.push("/shop/")}>
                See all footwear
              </button>
            </div>
          )}
          {data && data.items.length > 0 && (
            <>
              <div className="grid">
                {data.items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              {data.pages > 1 && (
                <nav className="pager" aria-label="Pages">
                  <button type="button" className="btn" disabled={page <= 1} onClick={() => update({ page: String(page - 1) })}>
                    Previous
                  </button>
                  <span className="chip" aria-current="page">
                    Page {page} of {data.pages}
                  </span>
                  <button type="button" className="btn" disabled={page >= data.pages} onClick={() => update({ page: String(page + 1) })}>
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
