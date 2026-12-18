import { r as __toESM } from "./_runtime.mjs";
import { _ as require_jsx_runtime, a as AccordionTrigger, i as AccordionItem, n as AccordionContent, r as AccordionHeader, t as Accordion, v as require_react } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { v as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, c as ChevronDown, o as Minus, t as X } from "./_libs/lucide-react.mjs";
import { a as GarmentFrame, b as sizesFor, g as getProduct, h as garments, l as money, n as Route, o as cn, p as fabricNotes, s as useCart, v as relatedProducts, y as sizeCharts } from "./_ssr/router-BsMtgXkq.mjs";
import { t as ProductCard } from "./_ssr/product-card-DX6GJ4_4.mjs";
import { a as DialogPortal, i as DialogOverlay, n as DialogClose, o as DialogTitle, r as DialogContent, s as DialogTrigger, t as Dialog } from "./_libs/@radix-ui/react-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-Bn50xpp-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { slug } = Route.useParams();
	const product = getProduct(slug);
	if (!product) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "px-6 py-24 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-5xl",
			children: "This piece has moved on."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			className: "mt-6 inline-flex h-11 items-center bg-ink px-5 text-xs font-medium tracking-label text-paper uppercase",
			children: "Back to the shop"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductDetail, { product });
}
function ProductDetail({ product }) {
	const [colorId, setColorId] = (0, import_react.useState)(product.colors[0].id);
	const [size, setSize] = (0, import_react.useState)(null);
	const [qty, setQty] = (0, import_react.useState)(1);
	const [needSize, setNeedSize] = (0, import_react.useState)(false);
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
			print: product.print
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid lg:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:sticky lg:top-24 lg:self-start",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarmentFrame, {
				garment: color.garment,
				print: product.print,
				alt: `${product.name} in ${color.name}`,
				className: "aspect-[3/4]"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5 py-8 md:px-10 lg:py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							className: "hover:text-ink",
							children: "Shop"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2",
							children: "/"
						}),
						product.name
					]
				}),
				product.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs font-medium tracking-label text-clay uppercase",
					children: product.badge
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-serif text-5xl",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-serif text-3xl tabular-nums",
					children: money(product.price)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-md text-sm leading-relaxed text-ink-soft",
					children: product.story
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-medium tracking-label uppercase",
						children: ["Color ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: ["— ", color.name]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex gap-2",
						children: product.colors.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": option.name,
							"aria-pressed": option.id === color.id,
							onClick: () => setColorId(option.id),
							className: cn("size-11 rounded-full border", option.id === color.id ? "border-ink" : "border-transparent"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mx-auto block size-8 rounded-full border border-line",
								style: { backgroundColor: option.swatch }
							})
						}, option.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-label uppercase",
								children: "Size"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeGuide, { kind })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6", needSize && !size && "ring-1 ring-clay"),
							children: sizes.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": size === option,
								onClick: () => {
									setSize(option);
									setNeedSize(false);
								},
								className: cn("h-11 border text-sm", size === option ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"),
								children: option
							}, option))
						}),
						needSize && !size ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-clay",
							children: "Choose a size to add this to your bag."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted",
							children: sizeCharts[kind].note
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-12 items-center border border-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex size-12 items-center justify-center",
								"aria-label": "Decrease quantity",
								onClick: () => setQty((n) => Math.max(1, n - 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-8 text-center tabular-nums",
								children: qty
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex size-12 items-center justify-center",
								"aria-label": "Increase quantity",
								onClick: () => setQty((n) => Math.min(8, n + 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: addToBag,
						className: "h-12 flex-1 bg-ink text-xs font-medium tracking-label text-paper uppercase",
						children: "Add to bag"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-muted",
					children: "Printed for you after checkout. Free shipping over $75."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Accordion, {
					type: "multiple",
					className: "mt-10 border-t border-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
						value: "details",
						className: "border-b border-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger, {
							className: "group flex h-14 w-full items-center justify-between text-left text-sm",
							children: ["Details", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 transition-transform group-data-[state=open]:rotate-180" })]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
							className: "pb-5 text-sm leading-relaxed text-ink-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1",
								children: fabricNotes(kind).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
						value: "shipping",
						className: "border-b border-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger, {
							className: "group flex h-14 w-full items-center justify-between text-left text-sm",
							children: ["Shipping", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 transition-transform group-data-[state=open]:rotate-180" })]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
							className: "pb-5 text-sm leading-relaxed text-ink-soft",
							children: "Made to order and shipped in 5–8 days. Standard shipping is $6, or free over $75. Express is $14 and leaves the studio a day sooner."
						})]
					})]
				})
			]
		})]
	}), related.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-t border-line px-5 py-14 md:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-serif text-4xl",
			children: "You may also like"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4",
			children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: item }, item.slug))
		})]
	}) : null] });
}
function SizeGuide({ kind }) {
	const chart = sizeCharts[kind];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
		className: "text-xs text-muted underline underline-offset-4",
		children: "Size guide"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "fixed top-1/2 left-1/2 z-50 max-h-[85svh] w-[min(100%-2rem,36rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-paper p-6 outline-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-serif text-4xl",
					children: "Size guide"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					className: "inline-flex size-11 items-center justify-center",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					"Measurements in ",
					chart.unit,
					". ",
					chart.note
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "mt-6 w-full text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line text-xs tracking-label uppercase",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Size"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Length"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Width"
						}),
						chart.rows[0]?.sleeve ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 font-medium",
							children: "Sleeve"
						}) : null
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: chart.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2",
							children: row.size
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 tabular-nums",
							children: row.length
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 tabular-nums",
							children: row.width
						}),
						row.sleeve ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 tabular-nums",
							children: row.sleeve
						}) : null
					]
				}, row.size)) })]
			})
		]
	})] })] });
}
export { ProductPage as component };
