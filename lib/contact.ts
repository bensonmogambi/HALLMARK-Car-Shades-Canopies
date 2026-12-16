import site from "@/content/site.json";

/** Safe to import from client components (only pulls in site.json). */
export const WHATSAPP_NUMBER = site.whatsapp;
export const PHONE = site.phone;
export const PHONE_DISPLAY = site.phoneDisplay;
export const BUSINESS_NAME = site.name;

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${PHONE}`;

export function pageWaMessage(pageTitle: string, url?: string) {
  const clean = pageTitle.split("|")[0].trim();
  return `Hello ${BUSINESS_NAME}, I'm interested in "${clean}". Please send me a quote.${url ? `\n(Sent from ${url})` : ""}`;
}
