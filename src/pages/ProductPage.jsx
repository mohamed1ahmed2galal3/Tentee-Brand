import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getProduct } from "../data/products";
import { SIZES } from "../config";
import { Frame, useProductImages, probe } from "../components/SmartImage";
import { Qty } from "../components/CartDrawer";
import Price from "../components/Price";

export default function ProductPage() {
  const { slug } = useParams();
  const p = getProduct(slug);
  const { t, lang, money, addItem, setCartOpen } = useApp();
  const { loading, urls } = useProductImages(slug, 8);
  const [i, setI] = useState(0);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [warn, setWarn] = useState(false);
  const [chart, setChart] = useState(null);
  const [chartOpen, setChartOpen] = useState(false);

  // Size chart image: public/images/size-chart.png (or .jpg / .webp)
  useEffect(() => { probe("images/size-chart").then(setChart); }, []);
  useEffect(() => {
    if (!chartOpen) return;
    const onKey = (e) => e.key === "Escape" && setChartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chartOpen]);

  useEffect(() => { setI(0); setSize(null); setQty(1); setWarn(false); }, [slug]);
  if (!p) return <Navigate to="/" replace />;

  // When no real photos exist yet, show 5 labelled placeholders (final range: 5–8 images)
  const slots = urls.length ? urls : loading ? [] : Array.from({ length: 5 }, () => null);
  const total = slots.length || 1;
  const go = (d) => setI((x) => (x + d + total) % total);

  const add = () => {
    if (!size) { setWarn(true); return; }
    addItem(p.slug, size, qty);
    setCartOpen(true);
  };

  const label = (n) => `images/products/${p.slug}/${n + 1}.jpg`;

  return (
    <section className="pdp wrap">
      <Link to="/" className="back mono muted">{lang === "ar" ? "→" : "←"} {t.back}</Link>
      <div className="pdp-grid">
        <div className="gallery">
          <div className="g-main">
            <Frame url={slots[i]} ratio="4 / 5" label={label(i)} size="1600 × 2000" alt={`${p.name[lang]} ${i + 1}`} />
            {total > 1 && (
              <>
                <button className="g-arrow prev" onClick={() => go(-1)} aria-label={t.prev}>‹</button>
                <button className="g-arrow next" onClick={() => go(1)} aria-label={t.next}>›</button>
              </>
            )}
            <span className="g-count mono">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          </div>
          <div className="g-thumbs">
            {slots.map((u, n) => (
              <button key={n} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`${n + 1}`}>
                <Frame url={u} ratio="4 / 5" label={String(n + 1)} size="" />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <div className="mono pink tiny">{p.badge[lang]} · / {p.code}</div>
          <h1 className="pdp-title">{p.name[lang]}</h1>
          <div className="muted small color-line"><i className="swatch" style={{ background: p.swatch }} />{p.color[lang]}</div>
          <div className="pdp-price"><Price p={p} /></div>

          <div className="field-head">
            <span>{t.size}</span>
            {warn && !size && <em className="err">{t.pickSize}</em>}
            {chart && (
              <button type="button" className="link-btn guide-btn" onClick={() => setChartOpen(true)}>
                {lang === "ar" ? "جدول المقاسات" : "Size guide"}
              </button>
            )}
          </div>
          <div className="sizes" role="radiogroup" aria-label={t.size}>
            {SIZES.map((s) => {
              const out = p.soldOut.includes(s);
              return (
                <button key={s} role="radio" aria-checked={size === s} disabled={out}
                  className={`size ${size === s ? "on" : ""}`} onClick={() => { setSize(s); setWarn(false); }}
                  title={out ? t.soldOut : s}>
                  {s}
                </button>
              );
            })}
          </div>

          <div className="field-head"><span>{t.quantity}</span></div>
          <Qty value={qty} t={t} onChange={(v) => setQty(Math.max(1, Math.min(v, 10)))} />

          <button className="btn btn-solid add" onClick={add}>
            {t.addToCart} — {money(p.price * qty)} <span className="arr">↗</span>
          </button>

          <div className="details">
            <h3>{t.details}</h3>
            <ul>{p.details[lang].map((d, n) => <li key={n}>{d}</li>)}</ul>
          </div>
        </div>
      </div>

      {chartOpen && chart && (
        <div className="modal" onClick={() => setChartOpen(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn modal-x" onClick={() => setChartOpen(false)} aria-label={t.close}>✕</button>
            <img src={chart} alt={lang === "ar" ? "جدول المقاسات" : "Size chart"} />
          </div>
        </div>
      )}
    </section>
  );
}
