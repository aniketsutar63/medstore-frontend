// Shared thresholds and status logic for medicines.
export const LOW_STOCK_THRESHOLD = 10;
export const EXPIRY_WARNING_DAYS = 30;

export function daysUntil(dateStr) {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

// Returns one of: "expired" | "expiring" | "low" | "ok"
export function getMedicineStatus(medicine) {
  const days = daysUntil(medicine.expiryDate);
  if (days !== null && days < 0) return "expired";
  if (days !== null && days <= EXPIRY_WARNING_DAYS) return "expiring";
  if (typeof medicine.quantity === "number" && medicine.quantity <= LOW_STOCK_THRESHOLD) return "low";
  return "ok";
}

export const STATUS_LABEL = {
  expired: "Expired",
  expiring: "Expiring soon",
  low: "Low stock",
  ok: "In stock",
};

export function formatCurrency(value) {
  if (value === null || value === undefined || value === "") return "—";
  return `₹${Number(value).toFixed(2)}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
