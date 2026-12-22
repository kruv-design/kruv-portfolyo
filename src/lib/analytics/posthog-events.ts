import posthog from "posthog-js";
import type { Locale } from "@/lib/i18n/config";

/**
 * PostHog (EU cloud) kurulumu + özel olaylar. Bilerek dar tutuldu:
 * - Hiçbir olay ad / e-posta / telefon / şirket / mesaj metni taşımaz.
 * - `posthog.identify` bu projede çağrılmaz; kişi profili oluşmaz (`identified_only`).
 * - `$ip` istemciden gönderilmez; session replay kapalı.
 * - Yalnızca çerez banner'ında "evet" (granted) sonrası başlar — öncesinde PostHog'a
 *   hiçbir istek gitmez, çerez/localStorage yazılmaz.
 */

export type LeadFormPlacement = "contact_page" | "hospitality";

// Kruv PostHog projesinin herkese açık proje anahtarı (phc_). GA4/Clarity kimlikleri gibi
// tarayıcıya zaten gider; yalnızca olay gönderebilir, veri okuyamaz. Env ile ezilebilir.
const DEFAULT_POSTHOG_KEY = "phc_r4M9u5UjKsP6P4PY7zqcgXkQ3ePMmEF8jPvvaVTeVHx5";
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || DEFAULT_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

function ready(): boolean {
  return typeof window !== "undefined" && Boolean(posthog.__loaded);
}

/** İdempotent. İzin verilmeden çağrılmamalı. */
export function initPostHog() {
  if (typeof window === "undefined" || !POSTHOG_KEY) return;
  if (!posthog.__loaded) {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      defaults: "2026-08-30",
      // App Router istemci geçişleri history API ile olur → her rota değişiminde $pageview.
      capture_pageview: "history_change",
      person_profiles: "identified_only",
      respect_dnt: true,
      property_denylist: ["$ip"],
      disable_session_recording: true,
    });
  }
  // Daha önce opt-out edilmiş (ör. izin geri alınıp tekrar verilmiş) tarayıcı.
  if (posthog.has_opted_out_capturing()) {
    posthog.opt_in_capturing({ captureEventName: false });
  }
}

/** Sitenin kendi çerez banner'ı ile PostHog'u eşitler. */
export function syncPostHogConsent(granted: boolean) {
  if (granted) {
    initPostHog();
  } else if (ready() && !posthog.has_opted_out_capturing()) {
    posthog.opt_out_capturing();
  }
}

/** Yalnızca sunucu 2xx + gerçek kayıt döndükten sonra çağrılmalı (honeypot değil). */
export function captureLeadFormSubmitted(form: LeadFormPlacement, locale: Locale) {
  if (!ready()) return;
  posthog.capture(
    "lead_form_submitted",
    { form, page: window.location.pathname, locale },
    // Toplu (3 sn) kuyruğu beklemeden gönder — sekme hemen kapanırsa da düşmesin.
    { send_instantly: true },
  );
}

export function captureContactCtaClicked(location: string, page: string) {
  if (!ready()) return;
  // Anasayfa CTA'ları (kruv.html enjekte HTML) tam sayfa geçişi yapar; kuyrukta
  // beklerse unload'da kaybolur → anında gönder.
  posthog.capture("contact_cta_clicked", { location, page }, { send_instantly: true });
}
