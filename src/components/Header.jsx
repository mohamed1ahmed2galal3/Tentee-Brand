import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Header() {
  const { t, toggleLang, count, setCartOpen } = useApp();
  const nav = useNavigate();
  const { pathname } = useLocation();

  const goTo = (id) => (e) => {
    e.preventDefault();
    if (pathname === "/") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    else nav("/", { state: { scrollTo: id } });
  };

  return (
    <header className="site-header">
      <div className="announce">
        <span className="dot" />
        <a href="#drop" onClick={goTo("drop")}>{t.announce}</a>
        <span className="mono muted transmission">{t.transmission}</span>
      </div>
      <div className="wrap navbar">
        <Link to="/" className="logo" aria-label="tentee">
          tentee<sup>®</sup>
        </Link>
        <nav className="nav">
          <a href="#drop" onClick={goTo("drop")} className="active">{t.nav.shop} <i className="dot" /></a>
          <a href="#drop" onClick={goTo("drop")}>{t.nav.drop} <b className="badge-new">NEW</b></a>
          <a href="#universe" onClick={goTo("universe")}>{t.nav.universe} ↗</a>
        </nav>
        <div className="actions">
          <button className="lang-btn" onClick={toggleLang} aria-label="Switch language">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>
            {t.langBtn}
          </button>
          <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label={t.cart}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            <span className="cart-count mono">{String(count).padStart(2, "0")}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
