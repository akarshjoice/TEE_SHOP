import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Minus, Plus, Search, ShoppingBag, X } from "lucide-react";
import { categories, products, searchProducts } from "@/lib/catalog";
import {
  selectCount,
  selectSubtotal,
  useCart,
  useHydrateCart,
} from "@/lib/cart-store";
import { FREE_SHIPPING_CENTS, money } from "@/lib/money";
import { GarmentFrame } from "@/components/garment";

export function SiteShell({ children }: { children: React.ReactNode }) {
  useHydrateCart();
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <div className="sticky top-0 z-40">
        <Announcement />
        <Header />
      </div>
      <SearchDialog />
      <CartDrawer />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}

function Announcement() {
  return (
    <p className="bg-ink px-4 py-2 text-center text-xs tracking-label text-paper uppercase">
      Made to order · Free shipping over $75
    </p>
  );
}

function Header() {
  const count = useCart(selectCount);
  const hydrated = useCart((s) => s.hydrated);
  const setSearch = useCart((s) => s.setSearchOpen);
  const setCart = useCart((s) => s.setCartOpen);
  const [menu, setMenu] = useState(false);

  return (
    <header className="border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="grid h-16 grid-cols-3 items-center px-4 md:px-8">
        <div className="flex items-center">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center md:hidden"
            aria-label="Open menu"
            onClick={() => setMenu(true)}
          >
            <Menu className="size-5" strokeWidth={1.5} />
          </button>
          <nav className="hidden items-center gap-6 md:flex">
            <Link to="/shop" className="text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink">
              Shop
            </Link>
            <Link
              to="/shop"
              search={{ cat: "hoodies" }}
              className="text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink"
            >
              Hoodies
            </Link>
            <Link
              to="/shop"
              search={{ cat: "saints" }}
              className="text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink"
            >
              Saints
            </Link>
            <Link to="/about" className="text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink">
              About
            </Link>
          </nav>
        </div>
        <Link
          to="/"
          className="justify-self-center font-serif text-3xl leading-none tracking-brand text-ink"
        >
          Agnus
        </Link>
        <div className="flex items-center justify-end">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center"
            aria-label="Search"
            onClick={() => setSearch(true)}
          >
            <Search className="size-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="relative inline-flex size-11 items-center justify-center"
            aria-label={hydrated && count ? `Bag, ${count} items` : "Bag"}
            onClick={() => setCart(true)}
          >
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            {hydrated && count > 0 ? (
              <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center bg-clay px-1 text-[10px] font-medium text-paper tabular-nums">
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </div>
      <MenuDialog open={menu} onOpenChange={setMenu} />
    </header>
  );
}

function MenuDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[min(100%,22rem)] flex-col bg-paper px-6 py-6 shadow-drawer outline-none">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-serif text-3xl">Agnus</Dialog.Title>
            <Dialog.Close className="inline-flex size-11 items-center justify-center" aria-label="Close menu">
              <X className="size-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>
          <nav className="mt-10 flex flex-col">
            <MenuLink to="/shop" onDone={() => onOpenChange(false)}>
              Shop all
            </MenuLink>
            {categories.map((cat) => (
              <MenuLink
                key={cat.id}
                to="/shop"
                search={{ cat: cat.id }}
                onDone={() => onOpenChange(false)}
              >
                {cat.name}
              </MenuLink>
            ))}
            <MenuLink to="/about" onDone={() => onOpenChange(false)}>
              About the house
            </MenuLink>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function MenuLink({
  to,
  search,
  children,
  onDone,
}: {
  to: "/shop" | "/about";
  search?: { cat: string };
  children: React.ReactNode;
  onDone: () => void;
}) {
  return (
    <Link
      to={to}
      search={search}
      onClick={onDone}
      className="border-b border-line py-4 font-serif text-3xl text-ink"
    >
      {children}
    </Link>
  );
}

function SearchDialog() {
  const open = useCart((s) => s.searchOpen);
  const setOpen = useCart((s) => s.setSearchOpen);
  const [q, setQ] = useState("");
  const results = useMemo(
    () => (q.trim() ? searchProducts(q) : products.slice(0, 5)),
    [q],
  );

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-2xl bg-paper px-5 pt-5 pb-6 shadow-drawer outline-none md:top-16">
          <div className="flex items-center gap-3 border-b border-line">
            <Search className="size-5 text-muted" strokeWidth={1.5} />
            <Dialog.Title className="sr-only">Search the shop</Dialog.Title>
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tees, saints, Christmas…"
              className="h-12 w-full bg-transparent text-base outline-none placeholder:text-muted"
            />
            <Dialog.Close className="inline-flex size-11 items-center justify-center" aria-label="Close search">
              <X className="size-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>
          <ul className="mt-3">
            {results.length === 0 ? (
              <li className="py-8 text-center text-sm text-muted">Nothing under that name.</li>
            ) : (
              results.map((product) => (
                <li key={product.slug}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-4 border-b border-line py-3"
                  >
                    <span>
                      <span className="block text-sm">{product.name}</span>
                      <span className="text-xs text-muted">{product.blurb}</span>
                    </span>
                    <span className="text-sm text-muted tabular-nums">{money(product.price)}</span>
                  </Link>
                </li>
              ))
            )}
          </ul>
          <Link
            to="/shop"
            search={{ q: q.trim() || undefined }}
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex text-xs font-medium tracking-label uppercase"
          >
            {q.trim() ? `View all results` : "Browse the shop"}
          </Link>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function CartDrawer() {
  const open = useCart((s) => s.cartOpen);
  const setOpen = useCart((s) => s.setCartOpen);
  const items = useCart((s) => s.items);
  const subtotal = useCart(selectSubtotal);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const remain = Math.max(0, FREE_SHIPPING_CENTS - subtotal);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(100%,26rem)] flex-col bg-paper shadow-drawer outline-none">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Dialog.Title className="font-serif text-3xl">Your bag</Dialog.Title>
            <Dialog.Close className="inline-flex size-11 items-center justify-center" aria-label="Close bag">
              <X className="size-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>
          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-start justify-center px-6">
              <p className="font-serif text-4xl">Nothing here yet.</p>
              <p className="mt-3 max-w-xs text-sm text-muted">
                Tees, fleece, and a few things for Christmas are waiting in the shop.
              </p>
              <Dialog.Close asChild>
                <Link
                  to="/shop"
                  className="mt-6 inline-flex h-11 items-center bg-ink px-5 text-xs font-medium tracking-label text-paper uppercase"
                >
                  Shop the edit
                </Link>
              </Dialog.Close>
            </div>
          ) : (
            <>
              <p className="border-b border-line px-5 py-3 text-xs text-muted">
                {remain > 0
                  ? `${money(remain)} away from free shipping`
                  : "You’ve got free shipping"}
              </p>
              <ul className="flex-1 overflow-y-auto px-5">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 border-b border-line py-4">
                    <Link
                      to="/products/$slug"
                      params={{ slug: item.slug }}
                      onClick={() => setOpen(false)}
                      className="w-20 shrink-0"
                    >
                      <GarmentFrame
                        garment={item.garment}
                        print={item.print}
                        alt=""
                        className="aspect-[3/4]"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm">{item.name}</p>
                        <p className="text-sm tabular-nums">{money(item.price * item.qty)}</p>
                      </div>
                      <p className="mt-1 text-xs text-muted">
                        {item.colorName} · {item.size}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-line">
                          <button
                            type="button"
                            className="inline-flex size-9 items-center justify-center"
                            aria-label="Decrease quantity"
                            onClick={() => setQty(item.key, item.qty - 1)}
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm tabular-nums">{item.qty}</span>
                          <button
                            type="button"
                            className="inline-flex size-9 items-center justify-center"
                            aria-label="Increase quantity"
                            onClick={() => setQty(item.key, item.qty + 1)}
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="text-xs tracking-wide text-muted uppercase"
                          onClick={() => remove(item.key)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-line px-5 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs tracking-label uppercase">Subtotal</span>
                  <span className="font-serif text-3xl tabular-nums">{money(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-muted">Shipping calculated at checkout.</p>
                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="mt-4 flex h-12 items-center justify-center bg-ink text-xs font-medium tracking-label text-paper uppercase"
                >
                  Checkout
                </Link>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="grid gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <p className="font-serif text-4xl">Agnus</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
            Quiet Catholic apparel. Heavyweight cotton, small prints, made when you order — so the
            pile never gets ahead of the prayer.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium tracking-label uppercase">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/shop" className="hover:text-brass-deep">
                All
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link to="/shop" search={{ cat: cat.id }} className="hover:text-brass-deep">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium tracking-label uppercase">House</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-brass-deep">
                About
              </Link>
            </li>
            <li>
              <Link to="/about" hash="shipping" className="hover:text-brass-deep">
                Shipping & care
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="hover:text-brass-deep">
                Bag & checkout
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-line px-5 py-4 text-xs text-muted md:flex-row md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Agnus</p>
        <p>Revelation 22:13</p>
      </div>
    </footer>
  );
}
