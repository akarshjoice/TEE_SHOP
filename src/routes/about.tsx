import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({ meta: [{ title: "About — Agnus" }] }),
});

function AboutPage() {
  return (
    <main>
      <section className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 md:px-14">
          <p className="text-xs font-medium tracking-label text-brass uppercase">The house</p>
          <h1 className="mt-3 font-serif text-5xl leading-[0.95] md:text-7xl">
            Cloth for a faith that lives in ordinary hours.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
            Agnus is a small Catholic apparel house. We print tees and fleece after you order
            them, in marks small enough to wear to work, to a classroom, to Sunday and Monday
            both.
          </p>
        </div>
        <img
          src="/catalog/still.jpg"
          alt="Folded tees in black, ivory, and olive"
          className="h-full max-h-[720px] w-full object-cover"
        />
      </section>

      <section className="grid gap-12 px-5 py-16 md:grid-cols-3 md:px-8">
        {[
          ["01", "Small on purpose", "A letter, a cross, a lamb. If it needs a paragraph on the shirt, it doesn’t belong in the edit."],
          ["02", "Made to order", "Nothing is printed until it’s yours. That keeps the cloth honest and the waste down."],
          ["03", "The same cotton", "Adult tees are 6.5 oz combed cotton. Fleece is midweight and brushed. Kids’ shirts are a softer hand."],
        ].map(([n, title, body]) => (
          <div key={n}>
            <p className="text-xs tracking-label text-brass">{n}</p>
            <h2 className="mt-3 font-serif text-3xl">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{body}</p>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-2">
        <img
          src="/catalog/garden.jpg"
          alt="Oatmeal crewneck in a quiet garden"
          className="h-full max-h-[680px] w-full object-cover"
        />
        <div className="flex flex-col justify-center px-5 py-16 md:px-14">
          <h2 className="font-serif text-4xl md:text-5xl">Why the lamb</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
            Agnus is the Latin for lamb — the one who was slain, and the one we follow. The
            name sits on the door, not across the chest. What you wear is the verse, the saint,
            the single word you actually want near you.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex h-12 w-fit items-center bg-ink px-6 text-xs font-medium tracking-label text-paper uppercase"
          >
            Shop the edit
          </Link>
        </div>
      </section>

      <section id="shipping" className="scroll-mt-28 border-t border-line px-5 py-16 md:px-8">
        <h2 className="font-serif text-4xl">Shipping & care</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-medium tracking-label uppercase">Timing</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Orders are printed to order and leave in 5–8 days. Express skips a day in the
              studio queue.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium tracking-label uppercase">Rates</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Standard is $6, and free over $75. Express is $14. You’ll see both at checkout
              before you place anything.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium tracking-label uppercase">Care</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Wash cold, inside out. Hang dry. The print is meant to stay; the dryer is not its
              friend.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
