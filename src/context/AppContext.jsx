import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { dict } from "../i18n";
import { getProduct } from "../data/products";
import { CURRENCY, WHATSAPP_NUMBER } from "../config";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => read("tentee_lang", "en"));
  const [items, setItems] = useState(() => read("tentee_cart", []));
  const [cartOpen, setCartOpen] = useState(false);

  const t = dict[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    write("tentee_lang", lang);
  }, [lang, t.dir]);

  useEffect(() => write("tentee_cart", items), [items]);

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));

  const addItem = (slug, size, qty = 1) =>
    setItems((prev) => {
      const i = prev.findIndex((x) => x.slug === slug && x.size === size);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: Math.min(next[i].qty + qty, 20) };
        return next;
      }
      return [...prev, { slug, size, qty }];
    });

  const setQty = (slug, size, qty) =>
    setItems((prev) =>
      prev
        .map((x) => (x.slug === slug && x.size === size ? { ...x, qty: Math.min(qty, 20) } : x))
        .filter((x) => x.qty > 0)
    );

  const removeItem = (slug, size) =>
    setItems((prev) => prev.filter((x) => !(x.slug === slug && x.size === size)));

  const cur = CURRENCY[lang];
  const money = (n) => `${n.toLocaleString("en-US")} ${cur}`;

  const lines = useMemo(
    () => items.map((it) => ({ ...it, product: getProduct(it.slug) })).filter((l) => l.product),
    [items]
  );
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.product.price, 0);

  const buildWhatsAppUrl = ({ name, address }) => {
    const w = t.wa;
    const rows = lines.map(
      (l, i) =>
        `${i + 1}) ${l.product.name[lang]}\n` +
        `   ${w.color}: ${l.product.color[lang].split("·")[0].trim()}\n` +
        `   ${w.size}: ${l.size}\n` +
        `   ${w.qty}: ${l.qty}\n` +
        `   ${money(l.qty * l.product.price)}`
    );
    const text =
      `${w.hello}\n\n${rows.join("\n\n")}\n\n` +
      `${w.total}: ${money(total)}\n\n` +
      `${w.name}: ${name}\n${w.address}: ${address}\n\n${w.thanks}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const value = {
    lang, t, toggleLang, lines, count, total, money,
    addItem, setQty, removeItem,
    cartOpen, setCartOpen, buildWhatsAppUrl,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
