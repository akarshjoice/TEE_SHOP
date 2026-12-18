export const FREE_SHIPPING_CENTS = 7500;
export const STANDARD_SHIPPING = 600;
export const EXPRESS_SHIPPING = 1400;

export function money(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function shippingCost(subtotal: number, method: "standard" | "express") {
  if (subtotal <= 0) return 0;
  if (method === "express") return EXPRESS_SHIPPING;
  return subtotal >= FREE_SHIPPING_CENTS ? 0 : STANDARD_SHIPPING;
}
