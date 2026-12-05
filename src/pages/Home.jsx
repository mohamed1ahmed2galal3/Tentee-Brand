import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { products } from "../data/products";
import { Photo, useProductImages, Frame } from "../components/SmartImage";

/* ---------- HERO ---------- */
function Hero() {
  const { t } = useApp();
  const [videoOk, setVideoOk] = useState(true);
  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <section className="hero" id="top">
      {/* ===== BACKGROUND VIDEO =====
          Put your file at:  public/video/hero.mp4   (optional poster: public/video/hero-poster.jpg)
          It autoplays muted + loops. If the file is missing the hero stays black. */}
      {videoOk && (
        <video className="hero-video" autoPlay muted loop playsInline preload="auto"
          poster={`${import.meta.env.BASE_URL}video/hero-poster.jpg`}
          onError={() => setVideoOk(false)}>
          <source src={`${import.meta.env.BASE_URL}video/hero.mp4`} type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      <div className="hero-shade" />

      <div className="wrap hero-top mono muted">
        <span><i className="dot" /> {t.heroTag}</span>
        <span>{t.heroLoc}</span>
      </div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="kicker mono pink"><i className="line" />{t.heroKicker}</div>
          <h1 className="display">
            <span className="solid">{t.h1a}</span>
            <span className="solid">{t.h1b}</span>
            <span className="outline">{t.h1c}</span>
          </h1>
          <p className="lead">{t.heroLead}</p>
          <p className="sub">{t.heroSub1}<br />{t.heroSub2}</p>
          <div className="cta-row">
            <a href="#drop" className="btn btn-solid" onClick={go("drop")}>{t.ctaShop} <span className="arr">↗</span></a>
            <a href="#universe" className="btn btn-text" onClick={go("universe")}>{t.ctaUniverse} <span className="arr">↗</span></a>
          </div>
          <div className="mono muted hero-note"><span className="pink">+</span> {t.heroNote}</div>
        </div>

        <div className="hero-card">
          <div className="mono muted lookbook">{t.lookbook}</div>
          <div className="hero-photo">
            {/* Recommended size: 1800 × 1000 px (landscape 1.8 : 1) */}
            <Photo path="images/hero/lookbook" ratio="1.8 / 1" size="1800 × 1000" alt={t.heroCardTitle} />
            <span className="sticker mono"><i className="dot" /> {t.heroBadge}</span>
          </div>
          <div className="hero-caption">
            <div>
              <div className="mono muted tiny">{t.heroCardTag}</div>
              <h2 className="cap-title">{t.heroCardTitle}<sup>™</sup></h2>
              <div className="muted small">{t.heroCardSub}</div>
            </div>
            <a href="#drop" className="square-link" onClick={go("drop")} aria-label={t.ctaShop}>↗</a>
          </div>
        </div>
      </div>

      <div className="wrap hero-bottom mono muted">
        <span>{t.notForEveryone}</span>
        <span>{t.scroll} ↓</span>
        <span>30°02′N 31°14′E</span>
      </div>
    </section>
  );
}

/* ---------- MARQUEE ---------- */
function Marquee() {
  const { t } = useApp();
  const run = Array.from({ length: 4 }).flatMap(() => t.marquee);
  const row = (key) => (
    <div className="marquee-row" key={key} aria-hidden={key === "b"}>
      {run.map((w, i) => (<span key={i}>{w}<em>✳</em></span>))}
    </div>
  );
  return <div className="marquee" dir="ltr">{row("a")}{row("b")}</div>;
}

/* ---------- PRODUCT CARD ---------- */
function Card({ p }) {
  const { t, lang, money } = useApp();
  const { urls } = useProductImages(p.slug, 1);
  return (
    <article className="card">
      <Link to={`/product/${p.slug}`} className="card-media" aria-label={p.name[lang]}>
        {/* Recommended size: 1600 × 2000 px (portrait 4 : 5) — the cover uses image 1 of the product */}
        <Frame url={urls[0]} ratio="4 / 5" label={`images/products/${p.slug}/1.jpg`} size="1600 × 2000" alt={p.name[lang]} />
        <span className="tag mono">{p.badge[lang]}</span>
        <span className="idx mono">/ {p.code}</span>
      </Link>
      <div className="card-info">
        <div>
          <div className="mono muted tiny">TENTEE* / {lang === "ar" ? "كرو نك" : "CREWNECKS"}</div>
          <h3 className="card-name">{p.name[lang]}</h3>
          <div className="muted small">{p.color[lang]}</div>
          <div className="card-price mono">{p.price.toLocaleString("en-US")} <small>{t.filters && (lang === "ar" ? "ج.م" : "EGP")}</small></div>
        </div>
        <Link to={`/product/${p.slug}`} className="plus" aria-label={p.name[lang]}>+</Link>
      </div>
    </article>
  );
}

/* ---------- DROP ---------- */
function Drop() {
  const { t } = useApp();
  const [filter, setFilter] = useState("all");
  const list = products.filter((p) => filter === "all" || p.filter === filter);
  return (
    <section className="drop wrap" id="drop">
      <div className="drop-head">
        <div>
          <div className="kicker mono pink"><i className="dot" />{t.dropKicker}</div>
          <h2 className="section-title">{t.dropTitleA} <span className="pink">{t.dropTitleB}</span> <span className="pink star">✳</span></h2>
          <p className="muted small">{t.dropSub}</p>
        </div>
        <div className="filters" role="tablist">
          {["all", "signature", "graphic"].map((k) => (
            <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>
              {t.filters[k]}{k === "all" && <sup className="mono">{String(products.length).padStart(2, "0")}</sup>}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">{list.map((p) => <Card key={p.slug} p={p} />)}</div>
      <div className="drop-foot mono muted"><span>{t.smallBatches}</span><span>{t.endOfDrop}</span></div>
    </section>
  );
}

/* ---------- MINDSET ---------- */
function Mindset() {
  const { t } = useApp();
  return (
    <section className="mindset" id="universe">
      <div className="wrap mindset-in">
        <div className="mono muted mindset-label">{t.mindsetLabel}<br />VERSION 20.50</div>
        <div className="mindset-copy">
          <div className="pink small up">{t.mindsetKicker}</div>
          <h2 className="mindset-title">{t.mindset1}<br />{t.mindset2a} <span className="pink">{t.mindset2b}</span></h2>
          <p className="muted body">{t.mindsetBody}</p>
        </div>
        <svg className="big-star" viewBox="0 0 100 100" aria-hidden="true"><g stroke="currentColor" strokeWidth="4"><path d="M50 2v96M2 50h96M16 16l68 68M84 16 16 84"/></g></svg>
      </div>
    </section>
  );
}

/* ---------- NEWSLETTER ---------- */
function Newsletter() {
  const { t } = useApp();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="newsletter">
      <div className="wrap nl-in">
        <div>
          <div className="mono pink tiny">{t.nlKicker}</div>
          <h2 className="nl-title">{t.nlTitleA} <span className="pink">{t.nlTitleB}</span></h2>
          <p className="muted small">{t.nlSub}</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setDone(true); }}>
          {done ? <p className="pink">{t.nlThanks}</p> : (
            <>
              <div className="nl-field">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.nlPlaceholder} aria-label={t.nlPlaceholder} />
                <button type="submit" aria-label="Subscribe">↗</button>
              </div>
              <div className="mono muted tiny">{t.nlDemo}</div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Drop />
      <Mindset />
      <Newsletter />
    </>
  );
}
