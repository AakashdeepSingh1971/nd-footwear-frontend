"use client";
import Link from "next/link";
import { useApi } from "@/lib/useApi";
import type { StoreInfo } from "@/lib/types";
import { Logo } from "./Logo";

export function Footer() {
  const { data } = useApi<StoreInfo>("/public/store");
  const phone = data ? data.whatsapp.replace(/^91/, "") : "";
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo tone="gold" height={30} />
          <p>Comfortable footwear for the whole family, from our two stores in Gurugram.</p>
        </div>
        <div>
          <h3>Visit us</h3>
          <ul>
            {(data?.stores || []).map((s) => (
              <li key={s.map_url}>
                <a href={s.map_url} target="_blank" rel="noopener noreferrer">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Order &amp; help</h3>
          <ul>
            {phone && (
              <li>
                <a href={`https://wa.me/${data!.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp {phone.slice(0, 5)} {phone.slice(5)}
                </a>
              </li>
            )}
            <li>
              <Link href="/stores/">Delivery &amp; timings</Link>
            </li>
            <li>
              <Link href="/account/">My orders</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">© {new Date().getFullYear()} N.D. Footwear</div>
    </footer>
  );
}
