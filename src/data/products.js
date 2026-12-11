// ============================================================
//  PRODUCTS
//  Images: drop files in  public/images/products/<slug>/  named 1.jpg, 2.jpg ... up to 8.jpg
//  (.jpg / .webp / .png all work). The site detects them automatically.
// ============================================================

export const products = [
  {
    slug: "signature",
    code: "001",
    filter: "signature",
    badge: { en: "Signature", ar: "سيجنتشر" },
    name: { en: "Signature Crew", ar: "سيجنتشر كرو" },
    color: { en: "Grey / Hot pink · Crewneck", ar: "رصاصي / فوشيا · كرو نك" },
    price: 850,
    oldPrice: 1100,
    soldOut: [], // e.g. ["XXL"]
    swatch: "#6f6b76",
    details: {
      en: [
        "Boxy fit crewneck sweatshirt with ribbed neckline, cuffs and hem",
        "Relaxed, boxy silhouette",
        "Hot pink embroidered lettering on the front",
        "Matching hot pink graphic embroidery on the sleeves",
        "Colourway: dark grey with hot pink embroidery",
      ],
      ar: [
        "سويت شيرت كرو نك بقصّة بوكسي، بحواف مضلّعة عند الرقبة والأكمام والذيل",
        "قصّة واسعة ومريحة",
        "تطريز بخط فوشيا على الصدر",
        "تطريز جرافيك بنفس اللون على الأكمام",
        "اللون: رصاصي غامق بتطريز فوشيا",
      ],
    },
  },
  {
    slug: "unseen",
    code: "002",
    filter: "graphic",
    badge: { en: "New drop", ar: "وصل حديثًا" },
    name: { en: "Unseen Crew", ar: "أنسين كرو" },
    color: { en: "Black / Baby blue · Graphic crewneck", ar: "أسود / سماوي فاتح · كرو نك جرافيك" },
    price: 850,
    oldPrice: 1100,
    soldOut: [],
    swatch: "#0d0d0f",
    details: {
      en: [
        "Boxy fit crewneck sweatshirt with ribbed neckline, cuffs and hem",
        "Relaxed, boxy silhouette",
        "Baby blue embroidered lettering on the front",
        "Matching baby blue graphic embroidery and lettering on the sleeves",
        "Colourway: black with baby blue embroidery",
      ],
      ar: [
        "سويت شيرت كرو نك بقصّة بوكسي، بحواف مضلّعة عند الرقبة والأكمام والذيل",
        "قصّة واسعة ومريحة",
        "تطريز بخط سماوي فاتح على الصدر",
        "تطريز جرافيك وكتابة بنفس اللون السماوي على الأكمام",
        "اللون: أسود بتطريز سماوي فاتح",
      ],
    },
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
