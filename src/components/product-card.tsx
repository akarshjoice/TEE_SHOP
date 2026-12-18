import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/catalog";
import { GarmentFrame } from "@/components/garment";
import { money } from "@/lib/money";

export function ProductCard({ product }: { product: Product }) {
  const color = product.colors[0];
  const colorLabel =
    product.colors.length === 1 ? color.name : `${product.colors.length} colors`;
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group block focus-visible:outline-offset-4"
    >
      <div className="relative overflow-hidden">
        <GarmentFrame
          garment={color.garment}
          print={product.print}
          alt={`${product.name} in ${color.name}`}
          className="aspect-[3/4] transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.badge ? (
          <span className="absolute top-3 left-3 bg-ink px-2 py-1 text-xs font-medium tracking-label text-paper uppercase">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm text-ink">{product.name}</h3>
        <p className="shrink-0 text-sm text-muted tabular-nums">{money(product.price)}</p>
      </div>
      <p className="mt-1 text-xs tracking-wide text-muted uppercase">{colorLabel}</p>
    </Link>
  );
}
