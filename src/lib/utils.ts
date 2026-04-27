export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number, currency = "INR"): string {
  if (price === 0) return "soon";
  if (currency === "INR") {
    const lakhs = price / 100000;
    return `₹${lakhs.toFixed(2)}L`;
  }
  return `$${price.toLocaleString()}`;
}

export function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  return `${months[s.getMonth()]} ${s.getDate()}–${e.getDate()}`;
}

export function getDaysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function openBooking(tripSlug?: string, source?: string) {
  window.dispatchEvent(
    new CustomEvent("open-booking", { detail: { tripSlug, source } })
  );
}
