"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import type { Order, User } from "@/lib/types";
import { rupees } from "@/lib/format";
import { logOut, useUser, userStore } from "@/lib/store";

const STATUS_TEXT: Record<Order["status"], string> = {
  NEW: "Received",
  CONFIRMED: "Confirmed",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export function AccountView() {
  const user = useUser();
  if (!user) {
    return (
      <div className="empty">
        <h1>My account</h1>
        <p>Log in to see your orders and saved address.</p>
        <Link href="/login/?next=/account/" className="btn btn-gold">
          Log in or sign up
        </Link>
      </div>
    );
  }
  return <Account user={user} />;
}

function Account({ user }: { user: User }) {
  const me = useApi<{ user: User }>("/auth/me", true);
  const orders = useApi<{ orders: Order[] }>("/auth/my-orders", true);

  // A token that no longer works (expired, or password changed elsewhere) logs the user out.
  useEffect(() => {
    if (me.error && /log in/i.test(me.error)) logOut();
  }, [me.error]);

  return (
    <div style={{ display: "grid", gap: 28 }}>
      <div className="section-head" style={{ marginBottom: 0 }}>
        <div>
          <div className="eyebrow">My account</div>
          <h1>{user.name ? `Hello, ${user.name.split(" ")[0]}` : "Hello"}</h1>
          <p className="muted">{user.email}</p>
        </div>
        <button type="button" className="btn" onClick={() => logOut()}>
          Log out
        </button>
      </div>

      <section>
        <h2 style={{ marginBottom: 12 }}>My orders</h2>
        {orders.loading && <p className="muted">Loading…</p>}
        {orders.error && <p className="notice">{orders.error}</p>}
        {orders.data && orders.data.orders.length === 0 && (
          <p className="muted">
            No orders yet. <Link href="/shop/">Start shopping</Link>
          </p>
        )}
        <div className="orders">
          {orders.data?.orders.map((o) => (
            <div key={o.order_no} className="order">
              <div className="order-head">
                <b>{o.order_no}</b>
                <span className={`status status-${o.status}`}>{STATUS_TEXT[o.status]}</span>
              </div>
              <div className="muted" style={{ fontSize: ".85rem" }}>
                {new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </div>
              {o.items.map((it) => (
                <div key={`${it.footwear_id}|${it.size}`} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span>
                    {it.name} · {it.color} · Size {it.size} × {it.quantity}
                  </span>
                  <span>{rupees(it.price * it.quantity)}</span>
                </div>
              ))}
              <div className="muted" style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: ".9rem" }}>
                <span>Delivery</span>
                <span>
                  {o.delivery_charge == null ? "Confirmed on call" : o.delivery_charge === 0 ? "Free" : rupees(o.delivery_charge)}
                </span>
              </div>
              <div style={{ textAlign: "right", fontWeight: 600 }}>Total {rupees(o.total + (o.delivery_charge ?? 0))}</div>
            </div>
          ))}
        </div>
      </section>

      <Profile user={me.data?.user || user} />
    </div>
  );
}

function Profile({ user }: { user: User }) {
  const [form, setForm] = useState({
    name: user.name || "",
    phone: user.phone || "",
    line1: user.address?.line1 || "",
    landmark: user.address?.landmark || "",
    city: user.address?.city || "",
    pincode: user.address?.pincode || "",
  });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const hasAddress = form.line1 || form.city || form.pincode;
      const res = await api<{ user: User }>("/auth/me", {
        method: "PUT",
        auth: true,
        body: {
          name: form.name,
          phone: form.phone,
          ...(hasAddress ? { address: { line1: form.line1, landmark: form.landmark, city: form.city, pincode: form.pincode } } : {}),
        },
      });
      userStore.set(res.user);
      setMsg({ ok: true, text: "Saved." });
    } catch (err) {
      setMsg({ ok: false, text: (err as ApiError).message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel" style={{ maxWidth: 560 }}>
      <h2>Saved details</h2>
      <p className="muted" style={{ fontSize: ".9rem" }}>Used to fill in your next order automatically.</p>
      <form className="form" onSubmit={save}>
        <div className="form-row">
          <div className="field">
            <label htmlFor="p-name">Name</label>
            <input id="p-name" value={form.name} onChange={set("name")} maxLength={60} />
          </div>
          <div className="field">
            <label htmlFor="p-phone">Mobile</label>
            <input id="p-phone" inputMode="numeric" value={form.phone} onChange={set("phone")} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="p-line1">House no., street, area</label>
          <input id="p-line1" value={form.line1} onChange={set("line1")} maxLength={150} />
        </div>
        <div className="field">
          <label htmlFor="p-landmark">Landmark</label>
          <input id="p-landmark" value={form.landmark} onChange={set("landmark")} maxLength={100} />
        </div>
        <div className="form-row">
          <div className="field">
            <label htmlFor="p-city">City</label>
            <input id="p-city" value={form.city} onChange={set("city")} maxLength={60} />
          </div>
          <div className="field">
            <label htmlFor="p-pincode">Pincode</label>
            <input id="p-pincode" inputMode="numeric" value={form.pincode} onChange={set("pincode")} maxLength={6} />
          </div>
        </div>
        {msg && <p className={`notice${msg.ok ? " notice-ok" : ""}`}>{msg.text}</p>}
        <button type="submit" className="btn btn-gold" disabled={busy}>
          {busy ? "Saving…" : "Save details"}
        </button>
      </form>
    </section>
  );
}
