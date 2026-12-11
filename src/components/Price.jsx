import { useApp } from "../context/AppContext";

export const discountPct = (p) =>
  p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

/** Old price (struck through) + current price + discount badge */
export default function Price({ p, qty = 1 }) {
  const { money } = useApp();
  const pct = discountPct(p);
  return (
    <div className="price">
      {pct > 0 && <s className="old">{money(p.oldPrice * qty)}</s>}
      <span className="now">{money(p.price * qty)}</span>
      {pct > 0 && <span className="off mono">-{pct}%</span>}
    </div>
  );
}
