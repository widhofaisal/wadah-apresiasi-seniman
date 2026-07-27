/**
 * Builds a wa.me click-to-chat link. `phone` must be digits only, international
 * format without "+" (e.g. "6281234567890").
 */
export function buildWaLink(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  const defaultMessage = "Halo WAPRES, saya ingin bertanya tentang kegiatan kelompok.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message ?? defaultMessage)}`;
}
