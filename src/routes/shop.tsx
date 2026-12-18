import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { categories, categoryName, filterProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";

type ShopSearch = {
  cat?: string;
  sort?: string;
  q?: string;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const sort = search.sort;
    return {
      cat: typeof search.cat === "string" ? search.cat : undefined,
      q: typeof search.q === "string" ? search.q : undefined,
      sort:
        sort === "price-asc" || sort === "price-desc" || sort === "new" || sort === "featured"
          ? sort
          : undefined,
    };
  },
  component: ShopPage,
  head: ({ match }) => {
    const cat = match.search.cat;
    const name = (cat && categoryName(cat)) || "Shop";
    return { meta: [{ title: `${name} — Agnus` }] };
  },
});

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "New" },
  { id: "price-asc", label: "Price · low" },
  { id: "price-desc", label: "Price · high" },
];

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const list = filterProducts(search);
  const title = (search.cat && categoryName(search.cat)) || "Shop all";
  const catMeta = categories.find((c) => c.id === search.cat);

  return (
    <main className="px-5 py-10 md:px-8 md:py-14">
      <p className="text-xs font-medium tracking-label text-brass uppercase">Agnus</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-5xl md:text-6xl">{title}</h1>
          <p className="mt-3 max-w-lg text-sm text-ink-soft">
            {search.q
              ? `Results for “${search.q}”.`
              : (catMeta?.line ?? "Every piece in the house, printed when you order.")}
          </p>
        </div>
        <label className="text-xs text-muted">
          <span className="mr-2 tracking-label uppercase">Sort</span>
          <select
            className="h-11 border border-line bg-paper px-3 text-sm text-ink"
            value={search.sort ?? "featured"}
            onChange={(e) => {
              const value = e.target.value;
              void navigate({
                to: "/shop",
                search: {
                  cat: search.cat,
                  q: search.q,
                  sort: value === "featured" ? undefined : value,
                },
              });
            }}
          >
            {sorts.map((sort) => (
              <option key={sort.id} value={sort.id}>
                {sort.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        <FilterChip active={!search.cat} search={{ q: search.q, sort: search.sort }}>
          All
        </FilterChip>
        {categories.map((cat) => (
          <FilterChip
            key={cat.id}
            active={search.cat === cat.id}
            search={{ cat: cat.id, q: search.q, sort: search.sort }}
          >
            {cat.name}
          </FilterChip>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-4xl">Nothing matches.</p>
          <Link to="/shop" className="mt-4 inline-flex text-sm underline">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {list.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

function FilterChip({
  children,
  active,
  search,
}: {
  children: React.ReactNode;
  active: boolean;
  search: ShopSearch;
}) {
  return (
    <Link
      to="/shop"
      search={search}
      className={cn(
        "inline-flex h-11 shrink-0 items-center border px-4 text-xs font-medium tracking-wide uppercase",
        active ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink hover:border-ink",
      )}
    >
      {children}
    </Link>
  );
}
