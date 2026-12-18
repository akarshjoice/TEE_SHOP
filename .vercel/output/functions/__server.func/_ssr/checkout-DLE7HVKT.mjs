import { r as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { v as Link, y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as GarmentFrame, c as EXPRESS_SHIPPING, i as Route$2, l as money, o as cn, s as useCart, u as shippingCost } from "./router-BsMtgXkq.mjs";
// node_modules/.nitro/vite/services/ssr/assets/checkout-DLE7HVKT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	email: "",
	name: "",
	line1: "",
	city: "",
	region: "",
	postal: "",
	method: "standard"
};
function CheckoutPage() {
	const { order: orderId } = Route$2.useSearch();
	const hydrated = useCart((s) => s.hydrated);
	const order = useCart((s) => s.orders.find((entry) => entry.id === orderId));
	if (orderId) {
		if (!hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "px-5 py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Fetching your order…"
			})
		});
		if (!order) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "px-5 py-20 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-5xl",
				children: "We can’t find that order."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				className: "mt-6 inline-flex text-sm underline",
				children: "Return to the shop"
			})]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confirmation, { order });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutForm, {});
}
function CheckoutForm() {
	const items = useCart((s) => s.items);
	const placeOrder = useCart((s) => s.placeOrder);
	const hydrated = useCart((s) => s.hydrated);
	const navigate = useNavigate();
	const [form, setForm] = (0, import_react.useState)(empty);
	const [errors, setErrors] = (0, import_react.useState)({});
	const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
	const shipping = shippingCost(subtotal, form.method);
	const total = subtotal + shipping;
	function update(key, value) {
		setForm((current) => ({
			...current,
			[key]: value
		}));
	}
	function submit(e) {
		e.preventDefault();
		const next = {};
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
			method: form.method
		});
		if (order) navigate({
			to: "/checkout",
			search: { order: order.id }
		});
	}
	if (hydrated && items.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "px-5 py-20 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-5xl",
			children: "Your bag is empty."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			className: "mt-6 inline-flex h-12 items-center bg-ink px-6 text-xs font-medium tracking-label text-paper uppercase",
			children: "Shop the edit"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "grid lg:grid-cols-[minmax(0,1fr)_24rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "px-5 py-10 md:px-10",
			noValidate: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-label text-brass uppercase",
					children: "Checkout"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-serif text-5xl",
					children: "Where should we send it?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-md text-sm text-muted",
					children: "This is a preview of the shop. Nothing is charged and nothing is printed — you’ll get an order note on the next screen."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-10 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-xs font-medium tracking-label uppercase",
						children: "Contact"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Email",
						value: form.email,
						error: errors.email,
						autoComplete: "email",
						onChange: (v) => update("email", v)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-8 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-xs font-medium tracking-label uppercase",
							children: "Shipping"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Full name",
							value: form.name,
							error: errors.name,
							autoComplete: "name",
							onChange: (v) => update("name", v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Address",
							value: form.line1,
							error: errors.line1,
							autoComplete: "address-line1",
							onChange: (v) => update("line1", v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "City",
									value: form.city,
									error: errors.city,
									autoComplete: "address-level2",
									onChange: (v) => update("city", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "State",
									value: form.region,
									error: errors.region,
									autoComplete: "address-level1",
									onChange: (v) => update("region", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Postal",
									value: form.postal,
									error: errors.postal,
									autoComplete: "postal-code",
									onChange: (v) => update("postal", v)
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-xs font-medium tracking-label uppercase",
						children: "Method"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Method, {
							checked: form.method === "standard",
							onSelect: () => update("method", "standard"),
							title: "Standard · 5–8 days",
							price: subtotal >= 7500 ? "Free" : money(600)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Method, {
							checked: form.method === "express",
							onSelect: () => update("method", "express"),
							title: "Express · 4–6 days",
							price: money(EXPRESS_SHIPPING)
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					className: "mt-8 h-12 w-full bg-ink text-xs font-medium tracking-label text-paper uppercase",
					children: ["Place order · ", money(total)]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "border-t border-line bg-card px-5 py-10 lg:border-t-0 lg:border-l",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs font-medium tracking-label uppercase",
					children: "In your bag"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-4",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarmentFrame, {
								garment: item.garment,
								print: item.print,
								alt: "",
								className: "w-16 shrink-0 aspect-[3/4]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: item.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted",
									children: [
										item.colorName,
										" · ",
										item.size,
										" · Qty ",
										item.qty
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm tabular-nums",
								children: money(item.price * item.qty)
							})
						]
					}, item.key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-6 space-y-2 border-t border-line pt-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Subtotal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: money(subtotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Shipping"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: shipping === 0 ? "Free" : money(shipping)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between pt-2 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: money(total)
							})]
						})
					]
				})
			]
		})]
	});
}
function Field({ label, value, error, onChange, autoComplete }) {
	const id = label.toLowerCase().replace(/\s+/g, "-");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		htmlFor: id,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				value,
				autoComplete,
				onChange: (e) => onChange(e.target.value),
				className: cn("mt-1 h-12 w-full border bg-paper px-3 outline-none", error ? "border-clay" : "border-line focus:border-ink")
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-xs text-clay",
				children: error
			}) : null
		]
	});
}
function Method({ checked, onSelect, title, price }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onSelect,
		"aria-pressed": checked,
		className: cn("flex h-14 items-center justify-between border px-4 text-left text-sm", checked ? "border-ink bg-paper" : "border-line"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums",
			children: price
		})]
	});
}
function Confirmation({ order }) {
	const placed = new Date(order.placedAt).toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-5 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-medium tracking-label text-brass uppercase",
				children: ["Order ", order.id]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-3 font-serif text-5xl md:text-6xl",
				children: [
					"Thank you, ",
					order.name.split(" ")[0],
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 max-w-lg text-base leading-relaxed text-ink-soft",
				children: [
					"In a live shop this would head to the print table and a note would go to ",
					order.email,
					". Here it’s a preview — nothing was charged on ",
					placed,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 border border-line p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: [
							order.line1,
							", ",
							order.city,
							", ",
							order.region,
							" ",
							order.postal
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted",
						children: [
							order.method === "express" ? "Express" : "Standard",
							" · ",
							money(order.total)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-3",
						children: order.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [item.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [
									" ",
									"· ",
									item.colorName,
									" · ",
									item.size,
									" · ×",
									item.qty
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: money(item.price * item.qty)
							})]
						}, item.key))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				className: "mt-8 inline-flex h-12 items-center bg-ink px-6 text-xs font-medium tracking-label text-paper uppercase",
				children: "Continue shopping"
			})
		]
	});
}
export { CheckoutPage as component };
