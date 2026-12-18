export type PrintId =
  | "alpha"
  | "afraid"
  | "lux"
  | "pax"
  | "risen"
  | "follow"
  | "heart"
  | "host"
  | "michael"
  | "lamb"
  | "star"
  | "noel"
  | "water";

export type GarmentId =
  | "tee-black"
  | "tee-ivory"
  | "tee-olive"
  | "tee-navy"
  | "hoodie-black"
  | "crew-oat"
  | "tee-kids";

export type GarmentKind = "tee" | "hoodie" | "crew" | "kids";

export type CategoryId =
  | "tees"
  | "hoodies"
  | "saints"
  | "eucharist"
  | "kids"
  | "seasonal";

export type Garment = {
  src: string;
  kind: GarmentKind;
  tone: "ink" | "light";
};

export const garments: Record<GarmentId, Garment> = {
  "tee-black": { src: "/catalog/tee-black.jpg", kind: "tee", tone: "light" },
  "tee-ivory": { src: "/catalog/tee-ivory.jpg", kind: "tee", tone: "ink" },
  "tee-olive": { src: "/catalog/tee-olive.jpg", kind: "tee", tone: "ink" },
  "tee-navy": { src: "/catalog/tee-navy.jpg", kind: "tee", tone: "light" },
  "hoodie-black": { src: "/catalog/hoodie-black.jpg", kind: "hoodie", tone: "light" },
  "crew-oat": { src: "/catalog/crew-oat.jpg", kind: "crew", tone: "ink" },
  "tee-kids": { src: "/catalog/tee-kids.jpg", kind: "kids", tone: "ink" },
};

export const categories: { id: CategoryId; name: string; line: string }[] = [
  { id: "tees", name: "Catholic T-Shirts", line: "Heavyweight cotton. Small marks." },
  { id: "hoodies", name: "Hoodies & Sweatshirts", line: "Fleece for the colder hours." },
  { id: "saints", name: "Saints & Devotions", line: "Names worth carrying." },
  { id: "eucharist", name: "Eucharistic", line: "Quiet cloth for the altar and after." },
  { id: "kids", name: "Kids’ Faith Apparel", line: "Soft cotton, simple signs." },
  { id: "seasonal", name: "Christmas", line: "The winter edit." },
];

export type ProductColor = {
  id: string;
  name: string;
  garment: GarmentId;
  swatch: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  categories: CategoryId[];
  print: PrintId;
  colors: ProductColor[];
  badge?: "New" | "Limited";
  blurb: string;
  story: string;
};

const TEE = ["XS", "S", "M", "L", "XL", "2XL"];
const FLEECE = ["S", "M", "L", "XL", "2XL"];
const KIDS = ["4", "6", "8", "10", "12"];

export function sizesFor(kind: GarmentKind) {
  if (kind === "kids") return KIDS;
  if (kind === "hoodie" || kind === "crew") return FLEECE;
  return TEE;
}

export const products: Product[] = [
  {
    slug: "first-and-last",
    name: "First & Last Tee",
    price: 4200,
    categories: ["tees"],
    print: "alpha",
    badge: "New",
    blurb: "Alpha and omega, small enough for every day.",
    story:
      "A chest mark of the first and the last — two Greek letters and a hairline between them. Cut from heavyweight cotton with a structured shoulder.",
    colors: [
      { id: "black", name: "Ink", garment: "tee-black", swatch: "#1c1712" },
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
      { id: "navy", name: "Navy", garment: "tee-navy", swatch: "#1d2a44" },
    ],
  },
  {
    slug: "be-not-afraid",
    name: "Be Not Afraid Tee",
    price: 4000,
    categories: ["tees", "saints"],
    print: "afraid",
    blurb: "The angel’s first words, set in small caps.",
    story:
      "Tracked small capitals, nothing else. A reminder that fits under a jacket and still reads when you take it off.",
    colors: [
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
      { id: "olive", name: "Olive", garment: "tee-olive", swatch: "#5c6344" },
      { id: "black", name: "Ink", garment: "tee-black", swatch: "#1c1712" },
    ],
  },
  {
    slug: "lux-mundi",
    name: "Lux Mundi Tee",
    price: 4200,
    categories: ["tees"],
    print: "lux",
    blurb: "A coin-sized cross inside a thin ring.",
    story:
      "Light of the world, reduced to a circle and a cross. The print sits high on the chest, the way a medal would.",
    colors: [
      { id: "navy", name: "Navy", garment: "tee-navy", swatch: "#1d2a44" },
      { id: "black", name: "Ink", garment: "tee-black", swatch: "#1c1712" },
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
    ],
  },
  {
    slug: "sacred-heart",
    name: "Sacred Heart Tee",
    price: 4400,
    categories: ["tees", "saints"],
    print: "heart",
    blurb: "A line-drawn heart, not a costume.",
    story:
      "The devotion, drawn with a single weight of line: heart, cross, nothing ornamental. Meant to be worn, not displayed.",
    colors: [
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
      { id: "black", name: "Ink", garment: "tee-black", swatch: "#1c1712" },
    ],
  },
  {
    slug: "hoc-est",
    name: "Hoc Est Tee",
    price: 4200,
    categories: ["tees", "eucharist"],
    print: "host",
    blurb: "A host and a cross. This is my body.",
    story:
      "From the Eucharistic collection. The mark is a circle the size of a coin, with a cross cut through the center.",
    colors: [
      { id: "navy", name: "Navy", garment: "tee-navy", swatch: "#1d2a44" },
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
    ],
  },
  {
    slug: "st-michael",
    name: "St. Michael Tee",
    price: 4400,
    categories: ["tees", "saints"],
    print: "michael",
    blurb: "A sword, a guard, two small wings.",
    story:
      "Defend us in battle — said with a vertical line and a pair of arcs. No illustration of a battle, just the instrument.",
    colors: [
      { id: "black", name: "Ink", garment: "tee-black", swatch: "#1c1712" },
      { id: "navy", name: "Navy", garment: "tee-navy", swatch: "#1d2a44" },
    ],
  },
  {
    slug: "pax",
    name: "Pax Tee",
    price: 3800,
    categories: ["tees"],
    print: "pax",
    blurb: "Peace, inside a ring.",
    story:
      "Three letters. A circle. Olive, ivory, or ink. The everyday shirt in the edit — the one that goes with everything you already own.",
    colors: [
      { id: "olive", name: "Olive", garment: "tee-olive", swatch: "#5c6344" },
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
      { id: "black", name: "Ink", garment: "tee-black", swatch: "#1c1712" },
    ],
  },
  {
    slug: "still-water",
    name: "Still Water Tee",
    price: 3800,
    categories: ["tees"],
    print: "water",
    blurb: "Three lines, like a psalm said quietly.",
    story:
      "He leads me beside still waters. The print is only the water — three even strokes across the chest.",
    colors: [
      { id: "olive", name: "Olive", garment: "tee-olive", swatch: "#5c6344" },
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
    ],
  },
  {
    slug: "risen-ink",
    name: "Risen Tee — Ink",
    price: 4400,
    categories: ["tees"],
    print: "risen",
    badge: "Limited",
    blurb: "An empty arch. The stone is gone.",
    story:
      "He is risen, drawn as architecture: a tomb arch and a threshold, printed in ivory on ink cotton. A short run.",
    colors: [{ id: "black", name: "Ink", garment: "tee-black", swatch: "#1c1712" }],
  },
  {
    slug: "risen-ivory",
    name: "Risen Tee — Ivory",
    price: 4400,
    categories: ["tees"],
    print: "risen",
    badge: "Limited",
    blurb: "The same empty tomb, reversed.",
    story:
      "The ivory colorway of the Risen tee. Same arch, printed in ink. Pair it with the black if you want both hours of the story.",
    colors: [{ id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" }],
  },
  {
    slug: "do-not-fear",
    name: "Do Not Fear Hoodie",
    price: 7800,
    categories: ["hoodies", "saints"],
    print: "afraid",
    blurb: "Midweight fleece. The same words, warmer.",
    story:
      "A pullover hoodie with the Be Not Afraid mark set above the pocket. Brushed inside, heavy enough for a parish hall in January.",
    colors: [{ id: "black", name: "Ink", garment: "hoodie-black", swatch: "#1c1712" }],
  },
  {
    slug: "follow-crew",
    name: "Follow Crew",
    price: 7200,
    categories: ["hoodies"],
    print: "follow",
    blurb: "Come after me. An oatmeal crewneck.",
    story:
      "A brushed crew with a small upward mark and the word Follow. Rib at the cuff and hem. The layer you leave on after Mass.",
    colors: [{ id: "oat", name: "Oatmeal", garment: "crew-oat", swatch: "#d9d0c2" }],
  },
  {
    slug: "stella-maris",
    name: "Stella Maris Crew",
    price: 7400,
    categories: ["hoodies", "seasonal"],
    print: "star",
    badge: "New",
    blurb: "Star of the Sea, for the cold weeks.",
    story:
      "Our Christmas crew. An eight-point star, open line, on oatmeal fleece. Named for Mary, star of the sea.",
    colors: [{ id: "oat", name: "Oatmeal", garment: "crew-oat", swatch: "#d9d0c2" }],
  },
  {
    slug: "noel",
    name: "Noël Tee",
    price: 4000,
    categories: ["tees", "seasonal"],
    print: "noel",
    badge: "New",
    blurb: "One word, in the old spelling.",
    story:
      "The Christmas tee. Noël in a high-contrast serif, nothing around it. Ivory or navy, both in the same heavyweight cotton as the rest of the house.",
    colors: [
      { id: "ivory", name: "Ivory", garment: "tee-ivory", swatch: "#f3efe6" },
      { id: "navy", name: "Navy", garment: "tee-navy", swatch: "#1d2a44" },
    ],
  },
  {
    slug: "little-lamb",
    name: "Little Lamb Tee",
    price: 2800,
    categories: ["kids"],
    print: "lamb",
    blurb: "A small lamb for smaller shoulders.",
    story:
      "Children’s cotton with a simple lamb drawn in one line. Soft hand, true-to-age fit, the same calm palette as the adult edit.",
    colors: [{ id: "cream", name: "Cream", garment: "tee-kids", swatch: "#f7f1e6" }],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function categoryName(id: string) {
  return categories.find((c) => c.id === id)?.name;
}

export function filterProducts(opts: { cat?: string; q?: string; sort?: string }) {
  let list = products.slice();
  if (opts.cat && opts.cat !== "all") {
    list = list.filter((p) => p.categories.includes(opts.cat as CategoryId));
  }
  if (opts.q) {
    const n = opts.q.trim().toLowerCase();
    if (n) {
      list = list.filter((p) => {
        const hay = `${p.name} ${p.blurb} ${p.story}`.toLowerCase();
        return hay.includes(n);
      });
    }
  }
  if (opts.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (opts.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (opts.sort === "new") {
    list.sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"));
  }
  return list;
}

export function relatedProducts(product: Product) {
  return products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        p.categories.some((c) => product.categories.includes(c)),
    )
    .slice(0, 4);
}

export function searchProducts(q: string) {
  return filterProducts({ q }).slice(0, 8);
}

type SizeRow = { size: string; length: string; width: string; sleeve?: string };

export const sizeCharts: Record<GarmentKind, { unit: string; rows: SizeRow[]; note: string }> = {
  tee: {
    unit: "inches",
    note: "Unisex fit. True to size — size up if you want it relaxed.",
    rows: [
      { size: "XS", length: "27", width: "16½", sleeve: "15" },
      { size: "S", length: "28", width: "18", sleeve: "15⅝" },
      { size: "M", length: "29", width: "20", sleeve: "17" },
      { size: "L", length: "30", width: "22", sleeve: "18½" },
      { size: "XL", length: "31", width: "24", sleeve: "20" },
      { size: "2XL", length: "32", width: "26", sleeve: "21½" },
    ],
  },
  hoodie: {
    unit: "inches",
    note: "Roomy through the body. The hood is unlined.",
    rows: [
      { size: "S", length: "27", width: "20", sleeve: "23" },
      { size: "M", length: "28", width: "22", sleeve: "24" },
      { size: "L", length: "29", width: "24", sleeve: "25" },
      { size: "XL", length: "30", width: "26", sleeve: "26" },
      { size: "2XL", length: "31", width: "28", sleeve: "27" },
    ],
  },
  crew: {
    unit: "inches",
    note: "Classic crew fit. Not oversized.",
    rows: [
      { size: "S", length: "26½", width: "20", sleeve: "23" },
      { size: "M", length: "27½", width: "22", sleeve: "24" },
      { size: "L", length: "28½", width: "24", sleeve: "25" },
      { size: "XL", length: "29½", width: "26", sleeve: "26" },
      { size: "2XL", length: "30½", width: "28", sleeve: "27" },
    ],
  },
  kids: {
    unit: "inches",
    note: "Sized by age. If between sizes, take the larger.",
    rows: [
      { size: "4", length: "16", width: "12" },
      { size: "6", length: "18", width: "13" },
      { size: "8", length: "20", width: "15" },
      { size: "10", length: "21", width: "16" },
      { size: "12", length: "22½", width: "17" },
    ],
  },
};

export function fabricNotes(kind: GarmentKind) {
  if (kind === "hoodie") {
    return [
      "80% cotton, 20% polyester fleece",
      "Midweight, brushed inside",
      "Kangaroo pocket, cotton drawcord",
      "Printed to order — ships in 5–8 days",
      "Wash cold, hang dry",
    ];
  }
  if (kind === "crew") {
    return [
      "80% cotton, 20% polyester",
      "Brushed fleece, ribbed cuff and hem",
      "Printed to order — ships in 5–8 days",
      "Wash cold, hang dry",
    ];
  }
  if (kind === "kids") {
    return [
      "100% cotton, softer hand",
      "Children’s fit",
      "Printed to order — ships in 5–8 days",
      "Wash cold, hang dry",
    ];
  }
  return [
    "100% combed cotton, 6.5 oz",
    "Taped neck, double-stitched hem",
    "Unisex fit",
    "Printed to order — ships in 5–8 days",
    "Wash cold, inside out, hang dry",
  ];
}
