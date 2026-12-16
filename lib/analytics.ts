declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Send a GA4 event. Conversion events used on this site:
 *  - whatsapp_click  (any WhatsApp link/button)
 *  - call_click      (any tel: link)
 *  - generate_lead   (quote form submitted / calculator sent)
 * Mark these as "key events" in GA4 Admin → Events.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, { page_path: window.location.pathname, ...params });
}
