import { useEffect, useState } from "react";

const BASE = import.meta.env.BASE_URL;
const EXTS = ["jpg", "jpeg", "webp", "png"];
const cache = new Map();

/** Finds the first existing image for a path without extension, e.g. "images/hero/lookbook" */
export function probe(path) {
  if (cache.has(path)) return cache.get(path);
  const p = (async () => {
    for (const ext of EXTS) {
      const url = `${BASE}${path}.${ext}`;
      const ok = await new Promise((res) => {
        const img = new Image();
        img.onload = () => res(true);
        img.onerror = () => res(false);
        img.src = url;
      });
      if (ok) return url;
    }
    return null;
  })();
  cache.set(path, p);
  return p;
}

/** All gallery images for a product: images/products/<slug>/1..8 */
export function useProductImages(slug, max = 8) {
  const [state, setState] = useState({ loading: true, urls: [] });
  useEffect(() => {
    let alive = true;
    Promise.all(
      Array.from({ length: max }, (_, i) =>
        probe(`images/products/${slug}/${i + 1}`),
      ),
    ).then(
      (all) => alive && setState({ loading: false, urls: all.filter(Boolean) }),
    );
    return () => {
      alive = false;
    };
  }, [slug, max]);
  return state;
}

/** Image box with a fixed aspect ratio. Shows a labelled placeholder until the real file exists. */
export function Photo({
  path,
  ratio = "4 / 5",
  size = "1600 × 2000",
  alt = "",
  fit = "cover",
}) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    let alive = true;
    probe(path).then((u) => alive && setUrl(u));
    return () => {
      alive = false;
    };
  }, [path]);
  return (
    <Frame
      url={url}
      ratio={ratio}
      label={`${path}.jpg`}
      size={size}
      alt={alt}
      fit={fit}
    />
  );
}

export function Frame({
  url,
  ratio = "4 / 5",
  label,
  size,
  alt = "",
  fit = "cover",
}) {
  return (
    <div className="frame" style={{ aspectRatio: ratio }}>
      {url ? (
        <img src={url} alt={alt} style={{ objectFit: fit }} draggable="false" />
      ) : (
        <div className="ph" aria-hidden="true">
          <span className="ph-size">{size}</span>
          <span className="ph-path">{label}</span>
        </div>
      )}
    </div>
  );
}
