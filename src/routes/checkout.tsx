import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { GarmentFrame } from "@/components/garment";
import { useCart, type Order } from "@/lib/cart-store";
import { EXPRESS_SHIPPING, money, shippingCost, STANDARD_SHIPPING } from "@/lib/money";
import { cn } from "@/lib/utils";

type CheckoutSearch = { order?: string };

export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>): CheckoutSearch => ({
    order: typeof search.order === "string" ? search.order : undefined,
  }),
  component: CheckoutPage,
  head: () => ({ meta: [{ title: "Checkout — Agnus" }] }),
});

type FormState = {
  email: string;
  name: string;
  line1: string;
  city: string;
  region: string;
  postal: string;
  method: "standard" | "express";
};

const empty: FormState = {
  email: "",
  name: "",
  line1: "",
  city: "",
  region: "",
  postal: "",
  method: "standard",
};

function CheckoutPage() {
  const { order: orderId } = Route.useSearch();
  const hydrated = useCart((s) => s.hydrated);
  const order = useCart((s) => s.orders.find((entry) => entry.id === orderId));

  if (orderId) {
    if (!hydrated) {
      return (
        <main className="px-5 py-20">
          <p className="text-sm text-muted">Fetching your order…</p>
        </main>
      );
    }
    if (!order) {
      return (
        <main className="px-5 py-20 text-center">
          <h1 className="font-serif text-5xl">We can’t find that order.</h1>
          <Link to="/shop" className="mt-6 inline-flex text-sm underline">
            Return to the shop
          </Link>
        </main>
      );
    }
    return <Confirmation order={order} />;
  }

  return <CheckoutForm />;
}

function CheckoutForm() {
  const items = useCart((s) => s.items);
  const placeOrder = useCart((s) => s.placeOrder);
  const hydrated = useCart((s) => s.hydrated);
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = shippingCost(subtotal, form.method);
  const total = subtotal + shipping;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a real email.";
    if (form.name.trim().length < 2) next.name = "Add the name for the parcel.";
    if (form.line1.trim().length < 4) next.line1 = "Add a street address.";
    if (form.city.trim().length < 2) next.city = "Add a city.";
    if (form.region.trim().length < 2) next.region = "Add a state.";
    if (form.postal.trim().length < 4) next.postal = "Add a postal code.";
    setErrors(next);
    if (Object.keys(next).length || !items.length) return;
    const order = placeOrder({
      email: form.email.trim(),
      name: form.name.trim(),
      line1: form.line1.trim(),
      city: form.city.trim(),
      region: form.region.trim(),
      postal: form.postal.trim(),
      method: form.method,
    });
    if (order) {
      void navigate({ to: "/checkout", search: { order: order.id } });
    }
  }

  if (hydrated && items.length === 0) {
    return (
      <main className="px-5 py-20 text-center">
        <h1 className="font-serif text-5xl">Your bag is empty.</h1>
        <Link
          to="/shop"
          className="mt-6 inline-flex h-12 items-center bg-ink px-6 text-xs font-medium tracking-label text-paper uppercase"
        >
          Shop the edit
        </Link>
      </main>
    );
  }

  return (
    <main className="grid lg:grid-cols-[minmax(0,1fr)_24rem]">
      <form onSubmit={submit} className="px-5 py-10 md:px-10" noValidate>
        <p className="text-xs font-medium tracking-label text-brass uppercase">Checkout</p>
        <h1 className="mt-2 font-serif text-5xl">Where should we send it?</h1>
        <p className="mt-3 max-w-md text-sm text-muted">
          This is a preview of the shop. Nothing is charged and nothing is printed — you’ll get
          an order note on the next screen.
        </p>

        <fieldset className="mt-10 space-y-4">
          <legend className="text-xs font-medium tracking-label uppercase">Contact</legend>
          <Field
            label="Email"
            value={form.email}
            error={errors.email}
            autoComplete="email"
            onChange={(v) => update("email", v)}
          />
        </fieldset>

        <fieldset className="mt-8 space-y-4">
          <legend className="text-xs font-medium tracking-label uppercase">Shipping</legend>
          <Field label="Full name" value={form.name} error={errors.name} autoComplete="name" onChange={(v) => update("name", v)} />
          <Field label="Address" value={form.line1} error={errors.line1} autoComplete="address-line1" onChange={(v) => update("line1", v)} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="City" value={form.city} error={errors.city} autoComplete="address-level2" onChange={(v) => update("city", v)} />
            <Field label="State" value={form.region} error={errors.region} autoComplete="address-level1" onChange={(v) => update("region", v)} />
            <Field label="Postal" value={form.postal} error={errors.postal} autoComplete="postal-code" onChange={(v) => update("postal", v)} />
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="text-xs font-medium tracking-label uppercase">Method</legend>
          <div className="mt-3 grid gap-2">
            <Method
              checked={form.method === "standard"}
              onSelect={() => update("method", "standard")}
              title="Standard · 5–8 days"
              price={subtotal >= 7500 ? "Free" : money(STANDARD_SHIPPING)}
            />
            <Method
              checked={form.method === "express"}
              onSelect={() => update("method", "express")}
              title="Express · 4–6 days"
              price={money(EXPRESS_SHIPPING)}
            />
          </div>
        </fieldset>

        <button
          type="submit"
          className="mt-8 h-12 w-full bg-ink text-xs font-medium tracking-label text-paper uppercase"
        >
          Place order · {money(total)}
        </button>
      </form>

      <aside className="border-t border-line bg-card px-5 py-10 lg:border-t-0 lg:border-l">
        <h2 className="text-xs font-medium tracking-label uppercase">In your bag</h2>
        <ul className="mt-4 space-y-4">
          {items.map((item) => (
            <li key={item.key} className="flex gap-3">
              <GarmentFrame
                garment={item.garment}
                print={item.print}
                alt=""
                className="w-16 shrink-0 aspect-[3/4]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm">{item.name}</p>
                <p className="text-xs text-muted">
                  {item.colorName} · {item.size} · Qty {item.qty}
                </p>
              </div>
              <p className="text-sm tabular-nums">{money(item.price * item.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd className="tabular-nums">{money(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Shipping</dt>
            <dd className="tabular-nums">{shipping === 0 ? "Free" : money(shipping)}</dd>
          </div>
          <div className="flex justify-between pt-2 font-medium">
            <dt>Total</dt>
            <dd className="tabular-nums">{money(total)}</dd>
          </div>
        </dl>
      </aside>
    </main>
  );
}

function Field({
  label,
  value,
  error,
  onChange,
  autoComplete,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  autoComplete?: string;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="block text-sm" htmlFor={id}>
      <span className="text-xs text-muted">{label}</span>
      <input
        id={id}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "mt-1 h-12 w-full border bg-paper px-3 outline-none",
          error ? "border-clay" : "border-line focus:border-ink",
        )}
      />
      {error ? <span className="mt-1 block text-xs text-clay">{error}</span> : null}
    </label>
  );
}

function Method({
  checked,
  onSelect,
  title,
  price,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  price: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={checked}
      className={cn(
        "flex h-14 items-center justify-between border px-4 text-left text-sm",
        checked ? "border-ink bg-paper" : "border-line",
      )}
    >
      <span>{title}</span>
      <span className="tabular-nums">{price}</span>
    </button>
  );
}

function Confirmation({ order }: { order: Order }) {
  const placed = new Date(order.placedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs font-medium tracking-label text-brass uppercase">Order {order.id}</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl">Thank you, {order.name.split(" ")[0]}.</h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
        In a live shop this would head to the print table and a note would go to {order.email}.
        Here it’s a preview — nothing was charged on {placed}.
      </p>
      <div className="mt-8 border border-line p-5">
        <p className="text-sm">
          {order.line1}, {order.city}, {order.region} {order.postal}
        </p>
        <p className="mt-1 text-xs text-muted">
          {order.method === "express" ? "Express" : "Standard"} · {money(order.total)}
        </p>
        <ul className="mt-5 space-y-3">
          {order.items.map((item) => (
            <li key={item.key} className="flex items-center justify-between gap-3 text-sm">
              <span>
                {item.name}
                <span className="text-muted">
                  {" "}
                  · {item.colorName} · {item.size} · ×{item.qty}
                </span>
              </span>
              <span className="tabular-nums">{money(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
      </div>
      <Link
        to="/shop"
        className="mt-8 inline-flex h-12 items-center bg-ink px-6 text-xs font-medium tracking-label text-paper uppercase"
      >
        Continue shopping
      </Link>
    </main>
  );
}
