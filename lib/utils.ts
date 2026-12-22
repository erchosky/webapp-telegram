import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Importe con su moneda: 12 € o 18,50 €. */
export function formatPrice(value: unknown, currency: unknown = "EUR") {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return String(value);
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: String(currency ?? "EUR"),
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

