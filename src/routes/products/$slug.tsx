import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import * as Accordion from "@radix-ui/react-accordion";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Minus, Plus, X } from "lucide-react";
import {
  fabricNotes,
  getProduct,
  relatedProducts,
  sizeCharts,
  sizesFor,
  type Product,
} from "@/lib/catalog";
import { garments } from "@/lib/catalog";
import { GarmentFrame } from "@/components/garment";
import { ProductCard } from "@/components/product-card";
import { useCart } from "@/lib/cart-store";
import { money } from "@/lib/money";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  component: ProductPage,
  head: ({ params }) => {
    const product = getProduct(params.slug);
    return {
      meta: [
        {
          title: product ? `${product.name} — Agnus` : "Not found — Agnus",
        },
      ],
    };
  },
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  if (!product) {
    return (
      <main className="px-6 py-24 text-center">
        <h1 className="font-serif text-5xl">This piece has moved on.</h1>
        <Link to="/shop" className="mt-6 inline-flex h-11 items-center bg-ink px-5 text-xs font-medium tracking-label text-paper uppercase">
          Back to the shop
        </Link>
      </main>
    );
  }
  return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const [colorId, setColorId] = useState(product.colors[0].id);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [needSize, setNeedSize] = useState(false);
  const add = useCart((s) => s.add);
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const kind = garments[color.garment].kind;
  const sizes = sizesFor(kind);
  const related = relatedProducts(product);

  function addToBag() {
    if (!size) {
      setNeedSize(true);
      return;
    }
    add({
      slug: product.slug,
      name: product.name,
      colorId: color.id,
      colorName: color.name,
      size,
      price: product.price,
      qty,
      garment: color.garment,
      print: product.print,
    });
  }

  return (
    <main>
      <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <GarmentFrame
            garment={color.garment}
            print={product.print}
            alt={`${product.name} in ${color.name}`}
            className="aspect-[3/4]"
          />
        </div>
        <div className="px-5 py-8 md:px-10 lg:py-12">
          <p className="text-xs text-muted">
            <Link to="/shop" className="hover:text-ink">
              Shop
            </Link>
            <span className="px-2">/</span>
            {product.name}
          </p>
          {product.badge ? (
            <p className="mt-4 text-xs font-medium tracking-label text-clay uppercase">{product.badge}</p>
          ) : null}
          <h1 className="mt-2 font-serif text-5xl">{product.name}</h1>
          <p className="mt-3 font-serif text-3xl tabular-nums">{money(product.price)}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">{product.story}</p>

          <div className="mt-8">
            <p className="text-xs font-medium tracking-label uppercase">
              Color <span className="text-muted">— {color.name}</span>
            </p>
            <div className="mt-3 flex gap-2">
              {product.colors.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-label={option.name}
                  aria-pressed={option.id === color.id}
                  onClick={() => setColorId(option.id)}
                  className={cn(
                    "size-11 rounded-full border",
                    option.id === color.id ? "border-ink" : "border-transparent",
                  )}
                >
                  <span
                    className="mx-auto block size-8 rounded-full border border-line"
                    style={{ backgroundColor: option.swatch }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium tracking-label uppercase">Size</p>
              <SizeGuide kind={kind} />
            </div>
            <div className={cn("mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6", needSize && !size && "ring-1 ring-clay")}>
              {sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={size === option}
                  onClick={() => {
                    setSize(option);
                    setNeedSize(false);
                  }}
                  className={cn(
                    "h-11 border text-sm",
                    size === option ? "border-ink bg-ink text-paper" : "border-line hover:border-ink",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            {needSize && !size ? (
              <p className="mt-2 text-xs text-clay">Choose a size to add this to your bag.</p>
            ) : (
              <p className="mt-2 text-xs text-muted">{sizeCharts[kind].note}</p>
            )}
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-12 items-center border border-line">
              <button
                type="button"
                className="inline-flex size-12 items-center justify-center"
                aria-label="Decrease quantity"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
              >
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center tabular-nums">{qty}</span>
              <button
                type="button"
                className="inline-flex size-12 items-center justify-center"
                aria-label="Increase quantity"
                onClick={() => setQty((n) => Math.min(8, n + 1))}
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={addToBag}
              className="h-12 flex-1 bg-ink text-xs font-medium tracking-label text-paper uppercase"
            >
              Add to bag
            </button>
          </div>
          <p className="mt-3 text-xs text-muted">
            Printed for you after checkout. Free shipping over $75.
          </p>

          <Accordion.Root type="multiple" className="mt-10 border-t border-line">
            <Accordion.Item value="details" className="border-b border-line">
              <Accordion.Header>
                <Accordion.Trigger className="group flex h-14 w-full items-center justify-between text-left text-sm">
                  Details
                  <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-5 text-sm leading-relaxed text-ink-soft">
                <ul className="space-y-1">
                  {fabricNotes(kind).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="shipping" className="border-b border-line">
              <Accordion.Header>
                <Accordion.Trigger className="group flex h-14 w-full items-center justify-between text-left text-sm">
                  Shipping
                  <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-5 text-sm leading-relaxed text-ink-soft">
                Made to order and shipped in 5–8 days. Standard shipping is $6, or free over $75.
                Express is $14 and leaves the studio a day sooner.
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-line px-5 py-14 md:px-8">
          <h2 className="font-serif text-4xl">You may also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

function SizeGuide({ kind }: { kind: keyof typeof sizeCharts }) {
  const chart = sizeCharts[kind];
  return (
    <Dialog.Root>
      <Dialog.Trigger className="text-xs text-muted underline underline-offset-4">
        Size guide
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[85svh] w-[min(100%-2rem,36rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-paper p-6 outline-none">
          <div className="flex items-start justify-between gap-4">
            <Dialog.Title className="font-serif text-4xl">Size guide</Dialog.Title>
            <Dialog.Close className="inline-flex size-11 items-center justify-center" aria-label="Close">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <p className="mt-2 text-sm text-muted">Measurements in {chart.unit}. {chart.note}</p>
          <table className="mt-6 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs tracking-label uppercase">
                <th className="py-2 font-medium">Size</th>
                <th className="py-2 font-medium">Length</th>
                <th className="py-2 font-medium">Width</th>
                {chart.rows[0]?.sleeve ? <th className="py-2 font-medium">Sleeve</th> : null}
              </tr>
            </thead>
            <tbody>
              {chart.rows.map((row) => (
                <tr key={row.size} className="border-b border-line">
                  <td className="py-2">{row.size}</td>
                  <td className="py-2 tabular-nums">{row.length}</td>
                  <td className="py-2 tabular-nums">{row.width}</td>
                  {row.sleeve ? <td className="py-2 tabular-nums">{row.sleeve}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
