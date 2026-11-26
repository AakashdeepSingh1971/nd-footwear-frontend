"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useApi } from "@/lib/useApi";
import type { ProductDetail, StoreInfo } from "@/lib/types";
import { percentOff, priceLabel, rupees, waLink } from "@/lib/format";
import { addToCart, MAX_QTY } from "@/lib/store";
import { ShoePlaceholder } from "@/components/Logo";

export function ProductView() {
  const id = useSearchParams().get("id");
  const { data, error, loading } = useApi<{ product: ProductDetail }>(id ? `/public/products/${encodeURIComponent(id)}` : null);
  const { data: store } = useApi<StoreInfo>("/public/store");

  if (!id) return <NotFound />;
  if (loading) return <p className="section muted">Loading…</p>;
  if (error) return <NotFound message={error} />;
  if (!data) return null;
  // Remount the picker when the product changes so selections reset.
  return <Picker key={`${data.product.id}|${data.product.selected_color}`} product={data.product} whatsapp={store?.whatsapp || null} />;
}

function NotFound({ message }: { message?: string }) {
  return (
    <div className="empty section">
      <h1>Product not found</h1>
      <p>{message || "This product may have been removed."}</p>
      <Link href="/shop/" className="btn">
        Browse all footwear
      </Link>
    </div>
  );
}

function Picker({ product, whatsapp }: { product: ProductDetail; whatsapp: string | null }) {
  const router = useRouter();
  // Open on the colour whose card was clicked.
  const [colourIndex, setColourIndex] = useState(() =>
    Math.max(0, product.colors.findIndex((c) => c.id === product.selected_color)),
  );
  const [mediaIndex, setMediaIndex] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const colour = product.colors[colourIndex];
  const media = colour.media;
  const shown = media[Math.min(mediaIndex, media.length - 1)];
  const selected = colour.sizes.find((s) => s.size === size && s.in_stock) || null;
  const price = selected ? selected.price : colour.price_min;
  // No size chosen: the cheapest size range's price and its own MRP.
  const mrp = selected ? selected.mrp : colour.price_min_mrp;
  const off = percentOff(price, mrp);

  useEffect(() => {
    document.title = `${product.name} | N.D. Footwear`;
  }, [product.name]);

  function chooseColour(i: number) {
    setColourIndex(i);
    // Keep the link pointing at the chosen colour, so it can be shared.
    window.history.replaceState(null, "", `/product/?id=${encodeURIComponent(product.colors[i].id)}`);
    setMediaIndex(0);
    setSize(null);
    setAdded(false);
  }

  function add(goToCart: boolean) {
    if (!selected) return;
    addToCart({
      sku: selected.sku,
      size: selected.size,
      quantity: qty,
      group_id: colour.id, // links the cart line back to this colour
      name: product.name,
      color: colour.color,
      price: selected.price,
      mrp: selected.mrp,
      image: media.find((m) => m.type === "image")?.url || null,
    });
    if (goToCart) router.push("/cart/");
    else setAdded(true);
  }

  const askText = `Hi, I'm interested in ${product.name} (${colour.color})${size ? `, size ${size}` : ""}. ${
    typeof window !== "undefined" ? window.location.href : ""
  }`;

  return (
    <>
      <div className="breadcrumb">
        <Link href="/shop/">Shop</Link>
        {product.category && (
          <>
            {" / "}
            <Link href={`/shop/?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
          </>
        )}
      </div>
      <div className="product">
        <div className="gallery">
          <div className="gallery-main">
            {!shown ? (
              <ShoePlaceholder />
            ) : shown.type === "video" ? (
              <video src={shown.url} controls playsInline muted />
            ) : (
              <img src={shown.url} alt={`${product.name} in ${colour.color}`} />
            )}
          </div>
          {media.length > 1 && (
            <div className="thumbs">
              {media.map((m, i) => (
                <button
                  key={m.url}
                  type="button"
                  className="thumb"
                  aria-pressed={i === mediaIndex}
                  aria-label={`Photo ${i + 1}`}
                  onClick={() => setMediaIndex(i)}
                >
                  {m.type === "video" ? <span>▶</span> : <img src={m.url} alt="" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="info">
          {product.tags.length > 0 && (
            <div className="tag-row">
              {product.tags.map((t) => (
                <span key={t} className={`tag${t === "New arrival" || t === "Top selling" ? " tag-auto" : ""}`}>
                  {t}
                </span>
              ))}
            </div>
          )}
          <div>
            <h1>{product.name}</h1>
            <p className="muted">{product.category}</p>
          </div>
          <div className="price">
            <b>{selected ? rupees(selected.price) : priceLabel(colour.price_min, colour.price_max)}</b>
            {mrp && price !== null && mrp > price && (
              <s>MRP {selected ? rupees(mrp) : priceLabel(colour.mrp_min, colour.mrp_max)}</s>
            )}
            {off && <em>{off}% off</em>}
          </div>

          {product.colors.length > 1 && (
            <div>
              <div className="option-label">
                Colour: <strong>{colour.color}</strong>
              </div>
              <div className="colours">
                {product.colors.map((c, i) => {
                  const img = c.media.find((m) => m.type === "image")?.url;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={`colour-btn${c.in_stock ? "" : " soldout"}`}
                      aria-pressed={i === colourIndex}
                      onClick={() => chooseColour(i)}
                    >
                      {img ? <img src={img} alt="" /> : <span className="dot" />}
                      {c.color}
                      {!c.in_stock && " (sold out)"}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <div className="option-label">
              Size: <strong>{size || "choose one"}</strong>
            </div>
            <div className="sizes">
              {colour.sizes.map((s) => (
                <button
                  key={s.size}
                  type="button"
                  className="size-btn"
                  disabled={!s.in_stock}
                  aria-pressed={s.size === size}
                  aria-label={s.in_stock ? `Size ${s.size}, ${rupees(s.price)}` : `Size ${s.size}, out of stock`}
                  onClick={() => {
                    setSize(s.size === size ? null : s.size);
                    setAdded(false);
                  }}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>

          {colour.in_stock ? (
            <>
              <div>
                <div className="option-label">Quantity</div>
                <div className="qty">
                  <button type="button" aria-label="Fewer" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                    −
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button type="button" aria-label="More" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}>
                    +
                  </button>
                </div>
              </div>
              <div className="buy">
                <button type="button" className="btn" disabled={!selected} onClick={() => add(false)}>
                  {added ? "Added ✓" : "Add to cart"}
                </button>
                <button type="button" className="btn btn-gold" disabled={!selected} onClick={() => add(true)}>
                  Buy now
                </button>
              </div>
              {!selected && <p className="muted" style={{ fontSize: ".85rem" }}>Choose a size to continue.</p>}
              {added && (
                <p className="notice notice-ok">
                  Added to your cart. <Link href="/cart/">Go to cart →</Link>
                </p>
              )}
            </>
          ) : (
            <p className="notice">This colour is out of stock right now. Ask us on WhatsApp and we&apos;ll tell you when it&apos;s back.</p>
          )}

          {whatsapp && (
            <a className="btn btn-wa" href={waLink(whatsapp, askText)} target="_blank" rel="noopener noreferrer">
              Ask about this on WhatsApp
            </a>
          )}

          <div className="perks">
            <div>
              <b>Pay on confirmation</b> by UPI or cash. No online payment needed.
            </div>
            <div>
              <b>Local delivery</b> in Gurugram, or parcel / Porter to other areas.
            </div>
            <div>
              <b>Try at our stores:</b> Home store and Sadar Bazar.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
