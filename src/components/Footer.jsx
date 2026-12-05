import { useApp } from "../context/AppContext";

export default function Footer() {
  const { t } = useApp();
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="logo">tentee<sup>®</sup></div>
        <div className="mono muted">{t.copyright}</div>
        <a className="back-top" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          {t.backToDrop} ↑
        </a>
        <div className="mono muted">{t.designedOn}</div>
      </div>
    </footer>
  );
}
