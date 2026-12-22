import { canTrackThirdParty } from "@/lib/analytics/consent";
import { initPostHog } from "@/lib/analytics/posthog-events";

/**
 * Next.js 15.3+ istemci enstrümantasyonu (PostHog Next.js kılavuzu).
 * Daha önce çerez banner'ında "evet" denmişse PostHog sayfa yüklenirken başlar;
 * aksi halde `Analytics.tsx` izin verildiği anda başlatır (GA4/Clarity ile aynı kural).
 */
if (canTrackThirdParty()) {
  initPostHog();
}
