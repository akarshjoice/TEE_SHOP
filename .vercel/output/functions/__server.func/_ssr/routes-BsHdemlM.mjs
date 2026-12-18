import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as ArrowRight } from "../_libs/lucide-react.mjs";
import { _ as products, a as GarmentFrame, d as categories } from "./router-BsMtgXkq.mjs";
import { t as ProductCard } from "./product-card-DX6GJ4_4.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BsHdemlM.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const featured = products.slice(0, 4);
	const rest = products.slice(4, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative min-h-[88svh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/catalog/hero.jpg",
					alt: "Someone in a black tee walking through a sunlit stone cloister",
					className: "absolute inset-0 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-ink/10" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative flex min-h-[88svh] items-end px-5 pt-24 pb-12 md:items-center md:px-14",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-xl text-paper",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-label uppercase",
								children: "The winter edit"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 font-serif text-6xl leading-[0.92] md:text-8xl",
								children: ["Wear your faith.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block italic",
									children: "Keep it close."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-md text-base leading-relaxed text-paper/85",
								children: "Heavyweight Catholic essentials. Small prints, quiet cloth, cut when you order — not pulled from a warehouse pile."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/shop",
									className: "inline-flex h-12 items-center bg-paper px-6 text-xs font-medium tracking-label text-ink uppercase",
									children: "Shop Catholic apparel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/about",
									className: "inline-flex h-12 items-center border border-paper/70 px-6 text-xs font-medium tracking-label text-paper uppercase",
									children: "Our story"
								})]
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "px-5 py-16 md:px-8 md:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-label text-brass uppercase",
					children: "Just in"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-serif text-4xl md:text-5xl",
					children: "The edit"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/shop",
					className: "inline-flex items-center gap-2 text-xs font-medium tracking-label uppercase",
					children: ["View all ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4",
				children: featured.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "border-t border-line px-5 py-16 md:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-label text-brass uppercase",
					children: "Collections"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-serif text-4xl md:text-5xl",
					children: "Find what you keep close"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 gap-3 md:grid-cols-3",
				children: categories.map((cat) => {
					const sample = products.find((p) => p.categories.includes(cat.id));
					if (!sample) return null;
					const color = sample.colors[0];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/shop",
						search: { cat: cat.id },
						className: "group relative block overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarmentFrame, {
							garment: color.garment,
							print: sample.print,
							alt: "",
							className: "aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.03]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-16",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-2xl text-paper md:text-3xl",
								children: cat.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-paper/80",
								children: cat.line
							})]
						})]
					}, cat.id);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "grid md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/catalog/garden.jpg",
				alt: "A person in an oatmeal crewneck standing in a walled garden",
				className: "h-full max-h-[820px] w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-center bg-ink px-6 py-16 text-paper md:px-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-label uppercase",
						children: "Christmas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-serif text-5xl leading-none md:text-6xl",
						children: "Stella Maris"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-base leading-relaxed text-paper/80",
						children: "Star of the Sea, drawn as an open star on oatmeal fleece. For the weeks when the light goes early and you still have somewhere to be."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/products/$slug",
						params: { slug: "stella-maris" },
						className: "mt-8 inline-flex h-12 w-fit items-center bg-paper px-6 text-xs font-medium tracking-label text-ink uppercase",
						children: "Shop the crew"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "px-5 py-16 md:px-8 md:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-4xl md:text-5xl",
				children: "More from the house"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4",
				children: rest.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "px-5 pb-8 md:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "border-y border-line py-16 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "mx-auto max-w-3xl font-serif text-3xl leading-snug italic md:text-5xl",
					children: "“I am the Alpha and the Omega, the first and the last, the beginning and the end.”"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "mt-6 text-xs font-medium tracking-label text-muted uppercase",
					children: "Revelation 22:13"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "grid gap-px bg-line md:grid-cols-3",
			children: [
				["Made when you order", "We print after you buy, so nothing sits unsold in a back room."],
				["Heavyweight cotton", "6.5 oz tees. Fleece that holds a shape. Marks small enough to live in."],
				["Ships in 5–8 days", "Free over $75. A note on care is tucked into every parcel."]
			].map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-paper px-6 py-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-serif text-3xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-ink-soft",
					children: body
				})]
			}, title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "grid items-center gap-8 px-5 py-16 md:grid-cols-2 md:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/catalog/still.jpg",
				alt: "A stack of folded black, ivory, and olive tees on a wooden table",
				className: "w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-label text-brass uppercase",
					children: "The house"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-serif text-4xl md:text-5xl",
					children: "Cloth that doesn’t shout."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-md text-base leading-relaxed text-ink-soft",
					children: "Agnus started at a parish print table. The marks stayed small on purpose — a word, a cross, a lamb — faith you can wear to work without explaining yourself."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/about",
					className: "mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-label uppercase",
					children: ["Read the story ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
				})
			] })]
		})
	] });
}
export { Home as component };
