import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { categories, products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import { GarmentFrame } from "@/components/garment";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [{ title: "Agnus — Wear your faith" }],
  }),
});

function Home() {
  const featured = products.slice(0, 4);
  const rest = products.slice(4, 8);
  return (
    <main>
      <section className="relative min-h-[88svh]">
        <img
          src="/catalog/hero.jpg"
          alt="Someone in a black tee walking through a sunlit stone cloister"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-ink/10" />
        <div className="relative flex min-h-[88svh] items-end px-5 pt-24 pb-12 md:items-center md:px-14">
          <div className="max-w-xl text-paper">
            <p className="text-xs font-medium tracking-label uppercase">The winter edit</p>
            <h1 className="mt-4 font-serif text-6xl leading-[0.92] md:text-8xl">
              Wear your faith.
              <span className="mt-1 block italic">Keep it close.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/85">
              Heavyweight Catholic essentials. Small prints, quiet cloth, cut when you order —
              not pulled from a warehouse pile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex h-12 items-center bg-paper px-6 text-xs font-medium tracking-label text-ink uppercase"
              >
                Shop Catholic apparel
              </Link>
              <Link
                to="/about"
                className="inline-flex h-12 items-center border border-paper/70 px-6 text-xs font-medium tracking-label text-paper uppercase"
              >
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-label text-brass uppercase">Just in</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl">The edit</h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-label uppercase"
          >
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 md:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-label text-brass uppercase">Collections</p>
          <h2 className="mt-2 font-serif text-4xl md:text-5xl">Find what you keep close</h2>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {categories.map((cat) => {
            const sample = products.find((p) => p.categories.includes(cat.id));
            if (!sample) return null;
            const color = sample.colors[0];
            return (
              <Link
                key={cat.id}
                to="/shop"
                search={{ cat: cat.id }}
                className="group relative block overflow-hidden"
              >
                <GarmentFrame
                  garment={color.garment}
                  print={sample.print}
                  alt=""
                  className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-16">
                  <p className="font-serif text-2xl text-paper md:text-3xl">{cat.name}</p>
                  <p className="mt-1 text-xs text-paper/80">{cat.line}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <img
          src="/catalog/garden.jpg"
          alt="A person in an oatmeal crewneck standing in a walled garden"
          className="h-full max-h-[820px] w-full object-cover"
        />
        <div className="flex flex-col justify-center bg-ink px-6 py-16 text-paper md:px-16">
          <p className="text-xs font-medium tracking-label uppercase">Christmas</p>
          <h2 className="mt-3 font-serif text-5xl leading-none md:text-6xl">Stella Maris</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-paper/80">
            Star of the Sea, drawn as an open star on oatmeal fleece. For the weeks when the
            light goes early and you still have somewhere to be.
          </p>
          <Link
            to="/products/$slug"
            params={{ slug: "stella-maris" }}
            className="mt-8 inline-flex h-12 w-fit items-center bg-paper px-6 text-xs font-medium tracking-label text-ink uppercase"
          >
            Shop the crew
          </Link>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-serif text-4xl md:text-5xl">More from the house</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {rest.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="px-5 pb-8 md:px-8">
        <figure className="border-y border-line py-16 text-center">
          <blockquote className="mx-auto max-w-3xl font-serif text-3xl leading-snug italic md:text-5xl">
            “I am the Alpha and the Omega, the first and the last, the beginning and the end.”
          </blockquote>
          <figcaption className="mt-6 text-xs font-medium tracking-label text-muted uppercase">
            Revelation 22:13
          </figcaption>
        </figure>
      </section>

      <section className="grid gap-px bg-line md:grid-cols-3">
        {[
          ["Made when you order", "We print after you buy, so nothing sits unsold in a back room."],
          ["Heavyweight cotton", "6.5 oz tees. Fleece that holds a shape. Marks small enough to live in."],
          ["Ships in 5–8 days", "Free over $75. A note on care is tucked into every parcel."],
        ].map(([title, body]) => (
          <div key={title} className="bg-paper px-6 py-10">
            <h3 className="font-serif text-3xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{body}</p>
          </div>
        ))}
      </section>

      <section className="grid items-center gap-8 px-5 py-16 md:grid-cols-2 md:px-8">
        <img
          src="/catalog/still.jpg"
          alt="A stack of folded black, ivory, and olive tees on a wooden table"
          className="w-full object-cover"
        />
        <div>
          <p className="text-xs font-medium tracking-label text-brass uppercase">The house</p>
          <h2 className="mt-2 font-serif text-4xl md:text-5xl">Cloth that doesn’t shout.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            Agnus started at a parish print table. The marks stayed small on purpose — a word, a
            cross, a lamb — faith you can wear to work without explaining yourself.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-label uppercase"
          >
            Read the story <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
