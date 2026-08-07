export function formatPrice(value) {
  return `$${Math.round(value)}`;
}

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// Valid demo promo codes (UI-only per the brief — no backend validation).
export const PROMO_CODES = {
  SAVE20: 0.2,
  WELCOME10: 0.1,
};
