// Infos publiques de la boutique (horaires et fermetures réglés dans l'admin),
// partagées par la page Contact et le pied de page. Une seule source de vérité : l'API.
import { cacheLife, cacheTag } from "next/cache";
import { apiFetch } from "./api";
import type { Locale, OpeningHours } from "./format";

export type ShopInfo = {
  hours: OpeningHours[];
  closures?: { day: string; reason: string }[]; // fermetures exceptionnelles à venir
};

// Mis en cache quelques minutes ; vidé tout de suite quand l'admin enregistre (tag « shop »)
export async function getShopInfo(locale: Locale): Promise<ShopInfo> {
  "use cache";
  cacheLife("minutes");
  cacheTag("shop");
  return apiFetch<ShopInfo>("/shop/info", locale);
}
