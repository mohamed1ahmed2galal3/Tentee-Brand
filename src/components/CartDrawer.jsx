import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { SHIPPING_FEE } from "../config";
import Price from "./Price";
import { Frame, useProductImages } from "./SmartImage";

function Qty({ value, onChange, t, min = 1 }) {
  return (
    <div className="qty">
      <button type="button" onClick={() => onChange(value - 1)} aria-label={t.dec}>−</button>
      <span className="mono">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} aria-label={t.inc}>+</button>
    </div>
  );
}
export { Qty };

function Thumb({ slug }) {
  const { urls } = useProductImages(slug, 1);
  return <div className="cart-thumb"><Frame url={urls[0]} ratio="4 / 5" label={`${slug}/1`} size="" /></div>;
}

export default function CartDrawer() {
  const { t, lang, count, lines, subtotal, savings, shipping, freeShipping, total, money, setQty, removeItem, cartOpen, setCartOpen, buildWhatsAppUrl } = useApp();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", address: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  const confirm = () => {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = t.errName;
    if (form.address.trim().length < 6) errs.address = t.errAddress;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const url = buildWhatsAppUrl({ name: form.name.trim(), address: form.address.trim() });
    const w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url;
  };

  const browse = () => {
    setCartOpen(false);
    nav("/", { state: { scrollTo: "drop" } });
  };

  return (
    <div className={`drawer-root ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen}>
      <div className="drawer-scrim" onClick={() => setCartOpen(false)} />
      <aside className="drawer" role="dialog" aria-label={t.cart}>
        <div className="drawer-head">
          <h2>{t.cart}</h2>
          <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label={t.close}>✕</button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>{t.cartEmpty}</p>
            <button className="btn btn-solid" onClick={browse}>{t.cartEmptyCta}</button>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              <ul className="cart-list">
                {lines.map((l) => (
                  <li key={l.slug + l.size} className="cart-line">
                    <Thumb slug={l.slug} />
                    <div className="cart-info">
                      <div className="cart-name">{l.product.name[lang]}</div>
                      <div className="muted small">{l.product.color[lang].split("·")[0]}</div>
                      <div className="muted small">{t.size}: <b className="pink">{l.size}</b></div>
                      <div className="cart-row">
                        <Qty value={l.qty} t={t} onChange={(v) => setQty(l.slug, l.size, v)} />
                        <button className="link-btn" onClick={() => removeItem(l.slug, l.size)}>{t.remove}</button>
                      </div>
                    </div>
                    <div className="cart-price"><Price p={l.product} qty={l.qty} /></div>
                  </li>
                ))}
              </ul>

              <div className="info-form">
                <h3>{t.yourInfo}</h3>
                <div className={`ship-note ${freeShipping ? "free" : ""}`}>
                  <span className="mono">{t.shipping}</span>
                  <p>
                    {freeShipping ? t.shipFreeNote : t.shipNote.replace("{fee}", money(SHIPPING_FEE))}
                    {!freeShipping && count === 1 && <><br /><b>{t.shipAddMore}</b></>}
                  </p>
                </div>
                <label>
                  <span>{t.name}</span>
                  <input value={form.name} placeholder={t.namePh} autoComplete="name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} />
                  {errors.name && <em className="err">{errors.name}</em>}
                </label>
                <label>
                  <span>{t.address}</span>
                  <textarea rows="3" value={form.address} placeholder={t.addressPh} autoComplete="street-address"
                    onChange={(e) => setForm({ ...form, address: e.target.value })} aria-invalid={!!errors.address} />
                  {errors.address && <em className="err">{errors.address}</em>}
                </label>
              </div>
            </div>

            <div className="drawer-foot">
              {savings > 0 && <div className="sum-row save-row"><span>{t.saved}</span><span className="mono">- {money(savings)}</span></div>}
              <div className="sum-row muted"><span>{t.subtotal}</span><span className="mono">{money(subtotal)}</span></div>
              <div className="sum-row muted"><span>{t.shipping}</span><span className="mono">{shipping === 0 ? t.free : money(shipping)}</span></div>
              <div className="total-row">
                <span>{t.total}</span>
                <strong className="mono pink">{money(total)}</strong>
              </div>
              <button className="btn btn-solid wa-btn" onClick={confirm}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.4A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.35-2 1.4-.5.05-1.15.07-1.85-.12a16 16 0 0 1-1.7-.63c-3-1.3-4.95-4.3-5.1-4.5-.15-.2-1.2-1.6-1.2-3s.75-2.1 1-2.4c.25-.3.55-.35.75-.35h.55c.18 0 .42-.07.65.5l.85 2.1c.07.15.1.3 0 .5l-.3.45-.45.5c-.15.15-.3.3-.13.6.17.3.75 1.25 1.6 2 1.1.98 2.05 1.3 2.35 1.45.3.15.47.12.65-.07l.9-1.05c.2-.27.4-.22.65-.12l1.95.95c.27.13.45.2.5.3.07.1.07.62-.18 1.3Z"/></svg>
                {t.confirm}
              </button>
              <p className="muted small center">{t.confirmNote}</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
