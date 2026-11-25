"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart, useUser } from "@/lib/store";
import { Logo } from "./Logo";

export function Header() {
  const cart = useCart();
  const user = useUser();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.reduce((n, i) => n + i.quantity, 0);

  function search(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    setMenuOpen(false);
    router.push(term ? `/shop/?q=${encodeURIComponent(term)}` : "/shop/");
  }

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label="N.D. Footwear home">
          <Logo tone="deep" height={34} />
        </Link>
        <nav className={`main-nav${menuOpen ? " open" : ""}`} aria-label="Main">
          <Link href="/shop/" onClick={() => setMenuOpen(false)}>Shop all</Link>
          <Link href="/shop/?tag=New%20arrival" onClick={() => setMenuOpen(false)}>New arrivals</Link>
          <Link href="/shop/?tag=Top%20selling" onClick={() => setMenuOpen(false)}>Top selling</Link>
          <Link href="/stores/" onClick={() => setMenuOpen(false)}>Our stores</Link>
          <form className="search" onSubmit={search} role="search">
            <input
              id="site-search"
              type="search"
              placeholder="Search shoes, colours…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products"
            />
          </form>
        </nav>
        <div className="header-actions">
          <Link href={user ? "/account/" : "/login/"} className="icon-link">
            {user ? (user.name ? user.name.split(" ")[0] : "Account") : "Log in"}
          </Link>
          <Link href="/cart/" className="cart-link">
            Cart{count > 0 && <span className="cart-count">{count}</span>}
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
