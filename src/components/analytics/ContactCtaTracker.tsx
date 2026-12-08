"use client";

import { useEffect } from "react";
import { captureContactCtaClicked } from "@/lib/analytics/posthog-events";

/**
 * "İletişim / Projeye başla" CTA tıklamaları → PostHog `contact_cta_clicked`.
 *
 * Tek bir delegasyonlu dinleyici: React bileşenleri ve anasayfanın `kruv.html`'den
 * enjekte edilen HTML'i (focus-cta, lets-talk, footer) aynı yerden yakalanır.
 * Bir dokunuş = bir `click` olayı = bir capture (aynı link için 800 ms içinde tekrar yok).
 *
 * Eşleşen linkler: `/{tr|en}/contact` (veya `/contact`) ya da `data-contact-cta` taşıyan
 * herhangi bir link (ör. hospitality WhatsApp). `data-contact-cta="..."` değeri varsa
 * location olarak kullanılır; yoksa konum DOM'dan çıkarılır.
 */

const CONTACT_PATH = /^\/(?:(?:tr|en)\/)?contact\/?$/;
const DEDUPE_MS = 800;

function isContactCta(anchor: HTMLAnchorElement): boolean {
  if (anchor.hasAttribute("data-contact-cta")) return true;
  try {
    const url = new URL(anchor.href, window.location.href);
    return url.origin === window.location.origin && CONTACT_PATH.test(url.pathname);
  } catch {
    return false;
  }
}

function ctaLocation(anchor: HTMLAnchorElement): string {
  const explicit = anchor.getAttribute("data-contact-cta");
  if (explicit) return explicit;

  const isButton = anchor.classList.contains("marketing-navbar-cta");
  if (anchor.closest("#site-nav-mobile-menu, .site-nav-mobile-links, .marketing-nav-mobile-footer")) {
    return isButton ? "mobile_menu_cta" : "mobile_menu_link";
  }
  if (anchor.closest("#site-nav, .marketing-navbar")) {
    return isButton ? "nav_cta" : "nav_link";
  }
  if (anchor.closest(".lets-talk")) return "lets_talk_band";
  if (anchor.closest("#journey-focus") || anchor.classList.contains("focus-cta")) {
    return "services_section";
  }
  if (anchor.closest("footer")) return "footer";
  return "in_page";
}

export function ContactCtaTracker() {
  useEffect(() => {
    let lastAnchor: HTMLAnchorElement | null = null;
    let lastAt = 0;

    function onClick(ev: MouseEvent) {
      if (ev.button !== 0) return;
      const target = ev.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || !isContactCta(anchor)) return;

      const now = Date.now();
      if (anchor === lastAnchor && now - lastAt < DEDUPE_MS) return;
      lastAnchor = anchor;
      lastAt = now;

      captureContactCtaClicked(ctaLocation(anchor), window.location.pathname);
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
