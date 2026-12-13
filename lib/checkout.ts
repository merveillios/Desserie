import type { PackId } from "./content.ts";

export type Store = "lynk" | "polar";

// Paste each product's checkout link here when it's ready. Empty = the Buy button shows as "coming soon".
const LINKS: Record<Store, Record<PackId, string>> = {
  lynk: { euphoria: "", midnight: "", fujifilm: "" },
  polar: { euphoria: "", midnight: "", fujifilm: "" },
};

const HOSTS: Record<Store, string[]> = {
  lynk: ["lynk.id", "lynkid.me"],
  polar: ["polar.sh"],
};

/** Only https links on the store's own domain get through; anything else fails the build instead of shipping. */
export function safeCheckoutUrl(url: string, store: Store): string | null {
  if (!url.trim()) return null;
  const u = new URL(url.trim());
  const hostOk = HOSTS[store].some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
  if (u.protocol !== "https:" || !hostOk || u.username || u.password) {
    throw new Error(`Checkout link for ${store} must be https on ${HOSTS[store].join(" or ")}: ${url}`);
  }
  return u.href;
}

export const checkoutUrl = (store: Store, pack: PackId) => safeCheckoutUrl(LINKS[store][pack], store);
