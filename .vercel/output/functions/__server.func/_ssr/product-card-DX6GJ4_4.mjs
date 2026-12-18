import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as GarmentFrame, l as money } from "./router-BsMtgXkq.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/product-card-DX6GJ4_4.js
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const color = product.colors[0];
	const colorLabel = product.colors.length === 1 ? color.name : `${product.colors.length} colors`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/products/$slug",
		params: { slug: product.slug },
		className: "group block focus-visible:outline-offset-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarmentFrame, {
					garment: color.garment,
					print: product.print,
					alt: `${product.name} in ${color.name}`,
					className: "aspect-[3/4] transition-transform duration-500 group-hover:scale-[1.03]"
				}), product.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute top-3 left-3 bg-ink px-2 py-1 text-xs font-medium tracking-label text-paper uppercase",
					children: product.badge
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm text-ink",
					children: product.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "shrink-0 text-sm text-muted tabular-nums",
					children: money(product.price)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs tracking-wide text-muted uppercase",
				children: colorLabel
			})
		]
	});
}
export { ProductCard as t };
