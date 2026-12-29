const DEFAULT_WA_NUMBER = "6285224410527";

export function getWhatsAppNumber(): string {
  const raw = (process.env.NEXT_PUBLIC_WA_NUMBER ?? DEFAULT_WA_NUMBER).replace(/\D/g, "");
  if (!raw) return DEFAULT_WA_NUMBER;
  return raw.startsWith("0") ? `62${raw.slice(1)}` : raw;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}
