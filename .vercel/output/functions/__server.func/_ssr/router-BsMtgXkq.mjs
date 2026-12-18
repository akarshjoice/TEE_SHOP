import { r as __toESM } from "../_runtime.mjs";
import { _ as createRootRoute, b as useRouter, d as HeadContent, g as createFileRoute, h as lazyRouteComponent, m as Outlet, p as createRouter, u as Scripts, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, i as Search, n as TriangleAlert, o as Minus, r as ShoppingBag, s as Menu, t as X } from "../_libs/lucide-react.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { a as DialogPortal, i as DialogOverlay, n as DialogClose, o as DialogTitle, r as DialogContent, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-BsMtgXkq.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var garments = {
	"tee-black": {
		src: "/catalog/tee-black.jpg",
		kind: "tee",
		tone: "light"
	},
	"tee-ivory": {
		src: "/catalog/tee-ivory.jpg",
		kind: "tee",
		tone: "ink"
	},
	"tee-olive": {
		src: "/catalog/tee-olive.jpg",
		kind: "tee",
		tone: "ink"
	},
	"tee-navy": {
		src: "/catalog/tee-navy.jpg",
		kind: "tee",
		tone: "light"
	},
	"hoodie-black": {
		src: "/catalog/hoodie-black.jpg",
		kind: "hoodie",
		tone: "light"
	},
	"crew-oat": {
		src: "/catalog/crew-oat.jpg",
		kind: "crew",
		tone: "ink"
	},
	"tee-kids": {
		src: "/catalog/tee-kids.jpg",
		kind: "kids",
		tone: "ink"
	}
};
var categories = [
	{
		id: "tees",
		name: "Catholic T-Shirts",
		line: "Heavyweight cotton. Small marks."
	},
	{
		id: "hoodies",
		name: "Hoodies & Sweatshirts",
		line: "Fleece for the colder hours."
	},
	{
		id: "saints",
		name: "Saints & Devotions",
		line: "Names worth carrying."
	},
	{
		id: "eucharist",
		name: "Eucharistic",
		line: "Quiet cloth for the altar and after."
	},
	{
		id: "kids",
		name: "Kids’ Faith Apparel",
		line: "Soft cotton, simple signs."
	},
	{
		id: "seasonal",
		name: "Christmas",
		line: "The winter edit."
	}
];
var TEE = [
	"XS",
	"S",
	"M",
	"L",
	"XL",
	"2XL"
];
var FLEECE = [
	"S",
	"M",
	"L",
	"XL",
	"2XL"
];
var KIDS = [
	"4",
	"6",
	"8",
	"10",
	"12"
];
function sizesFor(kind) {
	if (kind === "kids") return KIDS;
	if (kind === "hoodie" || kind === "crew") return FLEECE;
	return TEE;
}
var products = [
	{
		slug: "first-and-last",
		name: "First & Last Tee",
		price: 4200,
		categories: ["tees"],
		print: "alpha",
		badge: "New",
		blurb: "Alpha and omega, small enough for every day.",
		story: "A chest mark of the first and the last — two Greek letters and a hairline between them. Cut from heavyweight cotton with a structured shoulder.",
		colors: [
			{
				id: "black",
				name: "Ink",
				garment: "tee-black",
				swatch: "#1c1712"
			},
			{
				id: "ivory",
				name: "Ivory",
				garment: "tee-ivory",
				swatch: "#f3efe6"
			},
			{
				id: "navy",
				name: "Navy",
				garment: "tee-navy",
				swatch: "#1d2a44"
			}
		]
	},
	{
		slug: "be-not-afraid",
		name: "Be Not Afraid Tee",
		price: 4e3,
		categories: ["tees", "saints"],
		print: "afraid",
		blurb: "The angel’s first words, set in small caps.",
		story: "Tracked small capitals, nothing else. A reminder that fits under a jacket and still reads when you take it off.",
		colors: [
			{
				id: "ivory",
				name: "Ivory",
				garment: "tee-ivory",
				swatch: "#f3efe6"
			},
			{
				id: "olive",
				name: "Olive",
				garment: "tee-olive",
				swatch: "#5c6344"
			},
			{
				id: "black",
				name: "Ink",
				garment: "tee-black",
				swatch: "#1c1712"
			}
		]
	},
	{
		slug: "lux-mundi",
		name: "Lux Mundi Tee",
		price: 4200,
		categories: ["tees"],
		print: "lux",
		blurb: "A coin-sized cross inside a thin ring.",
		story: "Light of the world, reduced to a circle and a cross. The print sits high on the chest, the way a medal would.",
		colors: [
			{
				id: "navy",
				name: "Navy",
				garment: "tee-navy",
				swatch: "#1d2a44"
			},
			{
				id: "black",
				name: "Ink",
				garment: "tee-black",
				swatch: "#1c1712"
			},
			{
				id: "ivory",
				name: "Ivory",
				garment: "tee-ivory",
				swatch: "#f3efe6"
			}
		]
	},
	{
		slug: "sacred-heart",
		name: "Sacred Heart Tee",
		price: 4400,
		categories: ["tees", "saints"],
		print: "heart",
		blurb: "A line-drawn heart, not a costume.",
		story: "The devotion, drawn with a single weight of line: heart, cross, nothing ornamental. Meant to be worn, not displayed.",
		colors: [{
			id: "ivory",
			name: "Ivory",
			garment: "tee-ivory",
			swatch: "#f3efe6"
		}, {
			id: "black",
			name: "Ink",
			garment: "tee-black",
			swatch: "#1c1712"
		}]
	},
	{
		slug: "hoc-est",
		name: "Hoc Est Tee",
		price: 4200,
		categories: ["tees", "eucharist"],
		print: "host",
		blurb: "A host and a cross. This is my body.",
		story: "From the Eucharistic collection. The mark is a circle the size of a coin, with a cross cut through the center.",
		colors: [{
			id: "navy",
			name: "Navy",
			garment: "tee-navy",
			swatch: "#1d2a44"
		}, {
			id: "ivory",
			name: "Ivory",
			garment: "tee-ivory",
			swatch: "#f3efe6"
		}]
	},
	{
		slug: "st-michael",
		name: "St. Michael Tee",
		price: 4400,
		categories: ["tees", "saints"],
		print: "michael",
		blurb: "A sword, a guard, two small wings.",
		story: "Defend us in battle — said with a vertical line and a pair of arcs. No illustration of a battle, just the instrument.",
		colors: [{
			id: "black",
			name: "Ink",
			garment: "tee-black",
			swatch: "#1c1712"
		}, {
			id: "navy",
			name: "Navy",
			garment: "tee-navy",
			swatch: "#1d2a44"
		}]
	},
	{
		slug: "pax",
		name: "Pax Tee",
		price: 3800,
		categories: ["tees"],
		print: "pax",
		blurb: "Peace, inside a ring.",
		story: "Three letters. A circle. Olive, ivory, or ink. The everyday shirt in the edit — the one that goes with everything you already own.",
		colors: [
			{
				id: "olive",
				name: "Olive",
				garment: "tee-olive",
				swatch: "#5c6344"
			},
			{
				id: "ivory",
				name: "Ivory",
				garment: "tee-ivory",
				swatch: "#f3efe6"
			},
			{
				id: "black",
				name: "Ink",
				garment: "tee-black",
				swatch: "#1c1712"
			}
		]
	},
	{
		slug: "still-water",
		name: "Still Water Tee",
		price: 3800,
		categories: ["tees"],
		print: "water",
		blurb: "Three lines, like a psalm said quietly.",
		story: "He leads me beside still waters. The print is only the water — three even strokes across the chest.",
		colors: [{
			id: "olive",
			name: "Olive",
			garment: "tee-olive",
			swatch: "#5c6344"
		}, {
			id: "ivory",
			name: "Ivory",
			garment: "tee-ivory",
			swatch: "#f3efe6"
		}]
	},
	{
		slug: "risen-ink",
		name: "Risen Tee — Ink",
		price: 4400,
		categories: ["tees"],
		print: "risen",
		badge: "Limited",
		blurb: "An empty arch. The stone is gone.",
		story: "He is risen, drawn as architecture: a tomb arch and a threshold, printed in ivory on ink cotton. A short run.",
		colors: [{
			id: "black",
			name: "Ink",
			garment: "tee-black",
			swatch: "#1c1712"
		}]
	},
	{
		slug: "risen-ivory",
		name: "Risen Tee — Ivory",
		price: 4400,
		categories: ["tees"],
		print: "risen",
		badge: "Limited",
		blurb: "The same empty tomb, reversed.",
		story: "The ivory colorway of the Risen tee. Same arch, printed in ink. Pair it with the black if you want both hours of the story.",
		colors: [{
			id: "ivory",
			name: "Ivory",
			garment: "tee-ivory",
			swatch: "#f3efe6"
		}]
	},
	{
		slug: "do-not-fear",
		name: "Do Not Fear Hoodie",
		price: 7800,
		categories: ["hoodies", "saints"],
		print: "afraid",
		blurb: "Midweight fleece. The same words, warmer.",
		story: "A pullover hoodie with the Be Not Afraid mark set above the pocket. Brushed inside, heavy enough for a parish hall in January.",
		colors: [{
			id: "black",
			name: "Ink",
			garment: "hoodie-black",
			swatch: "#1c1712"
		}]
	},
	{
		slug: "follow-crew",
		name: "Follow Crew",
		price: 7200,
		categories: ["hoodies"],
		print: "follow",
		blurb: "Come after me. An oatmeal crewneck.",
		story: "A brushed crew with a small upward mark and the word Follow. Rib at the cuff and hem. The layer you leave on after Mass.",
		colors: [{
			id: "oat",
			name: "Oatmeal",
			garment: "crew-oat",
			swatch: "#d9d0c2"
		}]
	},
	{
		slug: "stella-maris",
		name: "Stella Maris Crew",
		price: 7400,
		categories: ["hoodies", "seasonal"],
		print: "star",
		badge: "New",
		blurb: "Star of the Sea, for the cold weeks.",
		story: "Our Christmas crew. An eight-point star, open line, on oatmeal fleece. Named for Mary, star of the sea.",
		colors: [{
			id: "oat",
			name: "Oatmeal",
			garment: "crew-oat",
			swatch: "#d9d0c2"
		}]
	},
	{
		slug: "noel",
		name: "Noël Tee",
		price: 4e3,
		categories: ["tees", "seasonal"],
		print: "noel",
		badge: "New",
		blurb: "One word, in the old spelling.",
		story: "The Christmas tee. Noël in a high-contrast serif, nothing around it. Ivory or navy, both in the same heavyweight cotton as the rest of the house.",
		colors: [{
			id: "ivory",
			name: "Ivory",
			garment: "tee-ivory",
			swatch: "#f3efe6"
		}, {
			id: "navy",
			name: "Navy",
			garment: "tee-navy",
			swatch: "#1d2a44"
		}]
	},
	{
		slug: "little-lamb",
		name: "Little Lamb Tee",
		price: 2800,
		categories: ["kids"],
		print: "lamb",
		blurb: "A small lamb for smaller shoulders.",
		story: "Children’s cotton with a simple lamb drawn in one line. Soft hand, true-to-age fit, the same calm palette as the adult edit.",
		colors: [{
			id: "cream",
			name: "Cream",
			garment: "tee-kids",
			swatch: "#f7f1e6"
		}]
	}
];
function getProduct(slug) {
	return products.find((p) => p.slug === slug);
}
function categoryName(id) {
	return categories.find((c) => c.id === id)?.name;
}
function filterProducts(opts) {
	let list = products.slice();
	if (opts.cat && opts.cat !== "all") list = list.filter((p) => p.categories.includes(opts.cat));
	if (opts.q) {
		const n = opts.q.trim().toLowerCase();
		if (n) list = list.filter((p) => {
			return `${p.name} ${p.blurb} ${p.story}`.toLowerCase().includes(n);
		});
	}
	if (opts.sort === "price-asc") list.sort((a, b) => a.price - b.price);
	else if (opts.sort === "price-desc") list.sort((a, b) => b.price - a.price);
	else if (opts.sort === "new") list.sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"));
	return list;
}
function relatedProducts(product) {
	return products.filter((p) => p.slug !== product.slug && p.categories.some((c) => product.categories.includes(c))).slice(0, 4);
}
function searchProducts(q) {
	return filterProducts({ q }).slice(0, 8);
}
var sizeCharts = {
	tee: {
		unit: "inches",
		note: "Unisex fit. True to size — size up if you want it relaxed.",
		rows: [
			{
				size: "XS",
				length: "27",
				width: "16½",
				sleeve: "15"
			},
			{
				size: "S",
				length: "28",
				width: "18",
				sleeve: "15⅝"
			},
			{
				size: "M",
				length: "29",
				width: "20",
				sleeve: "17"
			},
			{
				size: "L",
				length: "30",
				width: "22",
				sleeve: "18½"
			},
			{
				size: "XL",
				length: "31",
				width: "24",
				sleeve: "20"
			},
			{
				size: "2XL",
				length: "32",
				width: "26",
				sleeve: "21½"
			}
		]
	},
	hoodie: {
		unit: "inches",
		note: "Roomy through the body. The hood is unlined.",
		rows: [
			{
				size: "S",
				length: "27",
				width: "20",
				sleeve: "23"
			},
			{
				size: "M",
				length: "28",
				width: "22",
				sleeve: "24"
			},
			{
				size: "L",
				length: "29",
				width: "24",
				sleeve: "25"
			},
			{
				size: "XL",
				length: "30",
				width: "26",
				sleeve: "26"
			},
			{
				size: "2XL",
				length: "31",
				width: "28",
				sleeve: "27"
			}
		]
	},
	crew: {
		unit: "inches",
		note: "Classic crew fit. Not oversized.",
		rows: [
			{
				size: "S",
				length: "26½",
				width: "20",
				sleeve: "23"
			},
			{
				size: "M",
				length: "27½",
				width: "22",
				sleeve: "24"
			},
			{
				size: "L",
				length: "28½",
				width: "24",
				sleeve: "25"
			},
			{
				size: "XL",
				length: "29½",
				width: "26",
				sleeve: "26"
			},
			{
				size: "2XL",
				length: "30½",
				width: "28",
				sleeve: "27"
			}
		]
	},
	kids: {
		unit: "inches",
		note: "Sized by age. If between sizes, take the larger.",
		rows: [
			{
				size: "4",
				length: "16",
				width: "12"
			},
			{
				size: "6",
				length: "18",
				width: "13"
			},
			{
				size: "8",
				length: "20",
				width: "15"
			},
			{
				size: "10",
				length: "21",
				width: "16"
			},
			{
				size: "12",
				length: "22½",
				width: "17"
			}
		]
	}
};
function fabricNotes(kind) {
	if (kind === "hoodie") return [
		"80% cotton, 20% polyester fleece",
		"Midweight, brushed inside",
		"Kangaroo pocket, cotton drawcord",
		"Printed to order — ships in 5–8 days",
		"Wash cold, hang dry"
	];
	if (kind === "crew") return [
		"80% cotton, 20% polyester",
		"Brushed fleece, ribbed cuff and hem",
		"Printed to order — ships in 5–8 days",
		"Wash cold, hang dry"
	];
	if (kind === "kids") return [
		"100% cotton, softer hand",
		"Children’s fit",
		"Printed to order — ships in 5–8 days",
		"Wash cold, hang dry"
	];
	return [
		"100% combed cotton, 6.5 oz",
		"Taped neck, double-stitched hem",
		"Unisex fit",
		"Printed to order — ships in 5–8 days",
		"Wash cold, inside out, hang dry"
	];
}
var FREE_SHIPPING_CENTS = 7500;
var EXPRESS_SHIPPING = 1400;
function money(cents) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD"
	}).format(cents / 100);
}
function shippingCost(subtotal, method) {
	if (subtotal <= 0) return 0;
	if (method === "express") return EXPRESS_SHIPPING;
	return subtotal >= 7500 ? 0 : 600;
}
var useCart = create()(persist((set, get) => ({
	items: [],
	orders: [],
	hydrated: false,
	cartOpen: false,
	searchOpen: false,
	setCartOpen: (cartOpen) => set({ cartOpen }),
	setSearchOpen: (searchOpen) => set({ searchOpen }),
	add: (line) => {
		const key = `${line.slug}:${line.colorId}:${line.size}`;
		const items = get().items.map((item) => ({ ...item }));
		const existing = items.find((item) => item.key === key);
		if (existing) existing.qty = Math.min(8, existing.qty + (line.qty ?? 1));
		else items.push({
			...line,
			key,
			qty: Math.min(8, line.qty ?? 1)
		});
		set({
			items,
			cartOpen: true
		});
	},
	setQty: (key, qty) => {
		if (qty < 1) {
			set({ items: get().items.filter((item) => item.key !== key) });
			return;
		}
		set({ items: get().items.map((item) => item.key === key ? {
			...item,
			qty: Math.min(8, qty)
		} : item) });
	},
	remove: (key) => set({ items: get().items.filter((item) => item.key !== key) }),
	placeOrder: (info) => {
		const items = get().items;
		if (!items.length) return null;
		const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
		const shipping = shippingCost(subtotal, info.method);
		const order = {
			...info,
			id: `AG-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
			items,
			subtotal,
			shipping,
			total: subtotal + shipping,
			placedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		set({
			items: [],
			orders: [order, ...get().orders].slice(0, 8),
			cartOpen: false
		});
		return order;
	}
}), {
	name: "agnus-cart",
	skipHydration: true,
	partialize: (state) => ({
		items: state.items,
		orders: state.orders
	})
}));
function useHydrateCart() {
	(0, import_react.useEffect)(() => {
		useCart.persist.rehydrate().finally(() => {
			useCart.setState({ hydrated: true });
		});
	}, []);
}
function selectCount(state) {
	return state.items.reduce((sum, item) => sum + item.qty, 0);
}
function selectSubtotal(state) {
	return state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
}
function PrintMark({ id }) {
	switch (id) {
		case "alpha": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center font-serif leading-none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[46cqw]",
					children: "Α"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "my-[10cqw] block h-px w-1/2 bg-current" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[46cqw]",
					children: "Ω"
				})
			]
		});
		case "afraid": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-center font-sans text-[16cqw] font-medium uppercase leading-tight tracking-label",
			children: [
				"Be not",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"afraid"
			]
		});
		case "lux": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-full",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "22",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 18v28M18 32h28",
				stroke: "currentColor",
				strokeWidth: "1.5"
			})]
		});
		case "pax": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-square w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 100 100",
				className: "absolute inset-0 h-full w-full",
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "50",
					cy: "50",
					r: "46",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.6"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center font-serif text-[22cqw] tracking-brand",
				children: "PAX"
			})]
		});
		case "risen": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 80 72",
			className: "w-full",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M18 64V38c0-14 9-24 22-24s22 10 22 24v26",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M12 64h56",
					stroke: "currentColor",
					strokeWidth: "1.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "40",
					cy: "40",
					r: "2.4",
					fill: "currentColor"
				})
			]
		});
		case "follow": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 40 36",
				className: "w-[46%]",
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M20 4v22M20 4 11 13M20 4l9 9",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.6"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-[6cqw] font-sans text-[14cqw] font-medium uppercase tracking-label",
				children: "Follow"
			})]
		});
		case "heart": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 80",
			className: "w-full",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 6v12M25 12h14",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 30c0 0-14-10-18 0s2 18 18 30c16-12 22-20 18-30s-18 0-18 0z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			})]
		});
		case "host": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-full",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "22",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 20v24M22 32h20",
				stroke: "currentColor",
				strokeWidth: "1.4"
			})]
		});
		case "michael": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 84",
			className: "w-full",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 8v64",
					stroke: "currentColor",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M24 72h16",
					stroke: "currentColor",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M14 34h36",
					stroke: "currentColor",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M14 34c4-8 10-12 18-12s14 4 18 12",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.4"
				})
			]
		});
		case "lamb": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 80 56",
			className: "w-full",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "38",
					cy: "30",
					rx: "18",
					ry: "12",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "56",
					cy: "24",
					r: "7",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M60 18c2-4 6-5 8-3",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M28 40v8M36 42v8M46 42v8M54 40v7",
					stroke: "currentColor",
					strokeWidth: "1.4"
				})
			]
		});
		case "star": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			viewBox: "0 0 64 64",
			className: "w-full",
			"aria-hidden": true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 6 37 24h18L41 35l5 19-14-10-14 10 5-19L9 24h18z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinejoin: "round"
			})
		});
		case "noel": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-center font-serif text-[28cqw] leading-none tracking-brand",
			children: "Noël"
		});
		case "water": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 80 36",
			className: "w-full",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M4 8c8 0 8 8 16 8s8-8 16-8 8 8 16 8 8-8 16-8 8 8 8 8",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M4 18c8 0 8 8 16 8s8-8 16-8 8 8 16 8 8-8 16-8 8 8 8 8",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M4 28c8 0 8 6 16 6s8-6 16-6 8 6 16 6 8-6 16-6",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5"
				})
			]
		});
		default: return null;
	}
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var wide = /* @__PURE__ */ new Set([
	"afraid",
	"noel",
	"follow",
	"water",
	"alpha"
]);
var topFor = (kind) => {
	if (kind === "hoodie") return "33%";
	if (kind === "crew") return "36%";
	if (kind === "kids") return "39%";
	return "33%";
};
function GarmentFrame({ garment, print, alt, className }) {
	const spec = garments[garment];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("relative overflow-hidden bg-paper-deep", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: spec.src,
			alt,
			className: "h-full w-full object-cover"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("pointer-events-none absolute left-1/2 -translate-x-1/2 [container-type:inline-size]", wide.has(print) ? "w-[34%]" : "w-[20%]", spec.tone === "light" ? "text-paper mix-blend-screen" : "text-ink mix-blend-multiply"),
			style: { top: topFor(spec.kind) },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintMark, { id: print })
		})]
	});
}
function SiteShell({ children }) {
	useHydrateCart();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Announcement, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchDialog, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function Announcement() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "bg-ink px-4 py-2 text-center text-xs tracking-label text-paper uppercase",
		children: "Made to order · Free shipping over $75"
	});
}
function Header() {
	const count = useCart(selectCount);
	const hydrated = useCart((s) => s.hydrated);
	const setSearch = useCart((s) => s.setSearchOpen);
	const setCart = useCart((s) => s.setCartOpen);
	const [menu, setMenu] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "border-b border-line bg-paper/95 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid h-16 grid-cols-3 items-center px-4 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex size-11 items-center justify-center md:hidden",
						"aria-label": "Open menu",
						onClick: () => setMenu(true),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
							className: "size-5",
							strokeWidth: 1.5
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "hidden items-center gap-6 md:flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								className: "text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink",
								children: "Shop"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								search: { cat: "hoodies" },
								className: "text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink",
								children: "Hoodies"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								search: { cat: "saints" },
								className: "text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink",
								children: "Saints"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								className: "text-xs font-medium tracking-label text-ink-soft uppercase hover:text-ink",
								children: "About"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "justify-self-center font-serif text-3xl leading-none tracking-brand text-ink",
					children: "Agnus"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex size-11 items-center justify-center",
						"aria-label": "Search",
						onClick: () => setSearch(true),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "size-5",
							strokeWidth: 1.5
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "relative inline-flex size-11 items-center justify-center",
						"aria-label": hydrated && count ? `Bag, ${count} items` : "Bag",
						onClick: () => setCart(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
							className: "size-5",
							strokeWidth: 1.5
						}), hydrated && count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center bg-clay px-1 text-[10px] font-medium text-paper tabular-nums",
							children: count
						}) : null]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuDialog, {
			open: menu,
			onOpenChange: setMenu
		})]
	});
}
function MenuDialog({ open, onOpenChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed inset-y-0 left-0 z-50 flex w-[min(100%,22rem)] flex-col bg-paper px-6 py-6 shadow-drawer outline-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-serif text-3xl",
					children: "Agnus"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					className: "inline-flex size-11 items-center justify-center",
					"aria-label": "Close menu",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-5",
						strokeWidth: 1.5
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "mt-10 flex flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuLink, {
						to: "/shop",
						onDone: () => onOpenChange(false),
						children: "Shop all"
					}),
					categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuLink, {
						to: "/shop",
						search: { cat: cat.id },
						onDone: () => onOpenChange(false),
						children: cat.name
					}, cat.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuLink, {
						to: "/about",
						onDone: () => onOpenChange(false),
						children: "About the house"
					})
				]
			})]
		})] })
	});
}
function MenuLink({ to, search, children, onDone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		search,
		onClick: onDone,
		className: "border-b border-line py-4 font-serif text-3xl text-ink",
		children
	});
}
function SearchDialog() {
	const open = useCart((s) => s.searchOpen);
	const setOpen = useCart((s) => s.setSearchOpen);
	const [q, setQ] = (0, import_react.useState)("");
	const results = (0, import_react.useMemo)(() => q.trim() ? searchProducts(q) : products.slice(0, 5), [q]);
	(0, import_react.useEffect)(() => {
		if (!open) setQ("");
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-2xl bg-paper px-5 pt-5 pb-6 shadow-drawer outline-none md:top-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 border-b border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "size-5 text-muted",
							strokeWidth: 1.5
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "sr-only",
							children: "Search the shop"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							autoFocus: true,
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search tees, saints, Christmas…",
							className: "h-12 w-full bg-transparent text-base outline-none placeholder:text-muted"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "inline-flex size-11 items-center justify-center",
							"aria-label": "Close search",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								strokeWidth: 1.5
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3",
					children: results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "py-8 text-center text-sm text-muted",
						children: "Nothing under that name."
					}) : results.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/products/$slug",
						params: { slug: product.slug },
						onClick: () => setOpen(false),
						className: "flex items-center justify-between gap-4 border-b border-line py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm",
							children: product.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted",
							children: product.blurb
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted tabular-nums",
							children: money(product.price)
						})]
					}) }, product.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					search: { q: q.trim() || void 0 },
					onClick: () => setOpen(false),
					className: "mt-4 inline-flex text-xs font-medium tracking-label uppercase",
					children: q.trim() ? `View all results` : "Browse the shop"
				})
			]
		})] })
	});
}
function CartDrawer() {
	const open = useCart((s) => s.cartOpen);
	const setOpen = useCart((s) => s.setCartOpen);
	const items = useCart((s) => s.items);
	const subtotal = useCart(selectSubtotal);
	const setQty = useCart((s) => s.setQty);
	const remove = useCart((s) => s.remove);
	const remain = Math.max(0, FREE_SHIPPING_CENTS - subtotal);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed inset-y-0 right-0 z-50 flex w-[min(100%,26rem)] flex-col bg-paper shadow-drawer outline-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-line px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-serif text-3xl",
					children: "Your bag"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					className: "inline-flex size-11 items-center justify-center",
					"aria-label": "Close bag",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-5",
						strokeWidth: 1.5
					})
				})]
			}), items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-start justify-center px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif text-4xl",
						children: "Nothing here yet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xs text-sm text-muted",
						children: "Tees, fleece, and a few things for Christmas are waiting in the shop."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							className: "mt-6 inline-flex h-11 items-center bg-ink px-5 text-xs font-medium tracking-label text-paper uppercase",
							children: "Shop the edit"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border-b border-line px-5 py-3 text-xs text-muted",
					children: remain > 0 ? `${money(remain)} away from free shipping` : "You’ve got free shipping"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex-1 overflow-y-auto px-5",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-4 border-b border-line py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products/$slug",
							params: { slug: item.slug },
							onClick: () => setOpen(false),
							className: "w-20 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarmentFrame, {
								garment: item.garment,
								print: item.print,
								alt: "",
								className: "aspect-[3/4]"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-1 flex-col",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm",
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm tabular-nums",
										children: money(item.price * item.qty)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted",
									children: [
										item.colorName,
										" · ",
										item.size
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-auto flex items-center justify-between pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center border border-line",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "inline-flex size-9 items-center justify-center",
												"aria-label": "Decrease quantity",
												onClick: () => setQty(item.key, item.qty - 1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-6 text-center text-sm tabular-nums",
												children: item.qty
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "inline-flex size-9 items-center justify-center",
												"aria-label": "Increase quantity",
												onClick: () => setQty(item.key, item.qty + 1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" })
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-xs tracking-wide text-muted uppercase",
										onClick: () => remove(item.key),
										children: "Remove"
									})]
								})
							]
						})]
					}, item.key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-line px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tracking-label uppercase",
								children: "Subtotal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-3xl tabular-nums",
								children: money(subtotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: "Shipping calculated at checkout."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/checkout",
							onClick: () => setOpen(false),
							className: "mt-4 flex h-12 items-center justify-center bg-ink text-xs font-medium tracking-label text-paper uppercase",
							children: "Checkout"
						})
					]
				})
			] })]
		})] })
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-line bg-paper",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-10 px-5 py-14 md:grid-cols-4 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif text-4xl",
						children: "Agnus"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-sm text-sm leading-relaxed text-ink-soft",
						children: "Quiet Catholic apparel. Heavyweight cotton, small prints, made when you order — so the pile never gets ahead of the prayer."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-label uppercase",
					children: "Shop"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						className: "hover:text-brass-deep",
						children: "All"
					}) }), categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: { cat: cat.id },
						className: "hover:text-brass-deep",
						children: cat.name
					}) }, cat.id))]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-label uppercase",
					children: "House"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "hover:text-brass-deep",
							children: "About"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							hash: "shipping",
							className: "hover:text-brass-deep",
							children: "Shipping & care"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/checkout",
							className: "hover:text-brass-deep",
							children: "Bag & checkout"
						}) })
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2 border-t border-line px-5 py-4 text-xs text-muted md:flex-row md:justify-between md:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" Agnus"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Revelation 22:13" })]
		})]
	});
}
var styles_default = "/assets/styles-DX5699r8.css";
var Route$5 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Agnus — Catholic Apparel" },
			{
				name: "description",
				content: "Agnus is a small Catholic apparel house. Heavyweight tees, hoodies, and quiet prints, made to order."
			},
			{
				name: "theme-color",
				content: "#f4efe6"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Outfit:wght@300;400;500;600&display=swap"
			},
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootComponent,
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-label text-brass uppercase",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-serif text-5xl",
				children: "That page isn’t here."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/",
				className: "mt-6 inline-flex h-11 items-center bg-ink px-5 text-xs font-medium tracking-label text-paper uppercase",
				children: "Back to Agnus"
			})
		]
	})
});
function RootComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$4 = () => import("./routes-BsHdemlM.mjs");
var Route$4 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [{ title: "Agnus — Wear your faith" }] })
});
var $$splitComponentImporter$3 = () => import("./about-D0z4FElh.mjs");
var Route$3 = createFileRoute("/about")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({ meta: [{ title: "About — Agnus" }] })
});
var $$splitComponentImporter$2 = () => import("./checkout-DLE7HVKT.mjs");
var Route$2 = createFileRoute("/checkout")({
	validateSearch: (search) => ({ order: typeof search.order === "string" ? search.order : void 0 }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => ({ meta: [{ title: "Checkout — Agnus" }] })
});
var $$splitComponentImporter$1 = () => import("./shop-e2UoqxGl.mjs");
var Route$1 = createFileRoute("/shop")({
	validateSearch: (search) => {
		const sort = search.sort;
		return {
			cat: typeof search.cat === "string" ? search.cat : void 0,
			q: typeof search.q === "string" ? search.q : void 0,
			sort: sort === "price-asc" || sort === "price-desc" || sort === "new" || sort === "featured" ? sort : void 0
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: ({ match }) => {
		const cat = match.search.cat;
		return { meta: [{ title: `${cat && categoryName(cat) || "Shop"} — Agnus` }] };
	}
});
var $$splitComponentImporter = () => import("../_slug-Bn50xpp-.mjs");
var Route = createFileRoute("/products/$slug")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: ({ params }) => {
		const product = getProduct(params.slug);
		return { meta: [{ title: product ? `${product.name} — Agnus` : "Not found — Agnus" }] };
	}
});
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	AboutRoute: Route$3.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$5
	}),
	CheckoutRoute: Route$2.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$5
	}),
	ShopRoute: Route$1.update({
		id: "/shop",
		path: "/shop",
		getParentRoute: () => Route$5
	}),
	ProductsSlugRoute: Route.update({
		id: "/products/$slug",
		path: "/products/$slug",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { products as _, GarmentFrame as a, sizesFor as b, EXPRESS_SHIPPING as c, categories as d, categoryName as f, getProduct as g, garments as h, Route$2 as i, money as l, filterProducts as m, Route as n, cn as o, fabricNotes as p, Route$1 as r, useCart as s, router_exports as t, shippingCost as u, relatedProducts as v, sizeCharts as y };
