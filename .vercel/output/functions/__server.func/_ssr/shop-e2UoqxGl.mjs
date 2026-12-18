import { v as Link, y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as categories, f as categoryName, m as filterProducts, o as cn, r as Route$1 } from "./router-BsMtgXkq.mjs";
import { t as ProductCard } from "./product-card-DX6GJ4_4.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/shop-e2UoqxGl.js
var import_jsx_runtime = require_jsx_runtime();
var sorts = [
	{
		id: "featured",
		label: "Featured"
	},
	{
		id: "new",
		label: "New"
	},
	{
		id: "price-asc",
		label: "Price · low"
	},
	{
		id: "price-desc",
		label: "Price · high"
	}
];
function ShopPage() {
	const search = Route$1.useSearch();
	const navigate = useNavigate();
	const list = filterProducts(search);
	const title = search.cat && categoryName(search.cat) || "Shop all";
	const catMeta = categories.find((c) => c.id === search.cat);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "px-5 py-10 md:px-8 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-label text-brass uppercase",
				children: "Agnus"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-serif text-5xl md:text-6xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-lg text-sm text-ink-soft",
					children: search.q ? `Results for “${search.q}”.` : catMeta?.line ?? "Every piece in the house, printed when you order."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mr-2 tracking-label uppercase",
						children: "Sort"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: "h-11 border border-line bg-paper px-3 text-sm text-ink",
						value: search.sort ?? "featured",
						onChange: (e) => {
							const value = e.target.value;
							navigate({
								to: "/shop",
								search: {
									cat: search.cat,
									q: search.q,
									sort: value === "featured" ? void 0 : value
								}
							});
						},
						children: sorts.map((sort) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: sort.id,
							children: sort.label
						}, sort.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex gap-2 overflow-x-auto pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
					active: !search.cat,
					search: {
						q: search.q,
						sort: search.sort
					},
					children: "All"
				}), categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
					active: search.cat === cat.id,
					search: {
						cat: cat.id,
						q: search.q,
						sort: search.sort
					},
					children: cat.name
				}, cat.id))]
			}),
			list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-20 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-serif text-4xl",
					children: "Nothing matches."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					className: "mt-4 inline-flex text-sm underline",
					children: "Clear filters"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4",
				children: list.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.slug))
			})
		]
	});
}
function FilterChip({ children, active, search }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/shop",
		search,
		className: cn("inline-flex h-11 shrink-0 items-center border px-4 text-xs font-medium tracking-wide uppercase", active ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink hover:border-ink"),
		children
	});
}
export { ShopPage as component };
