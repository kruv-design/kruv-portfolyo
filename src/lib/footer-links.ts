import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/get-messages";
import { withLocale } from "@/lib/i18n/path";

type FooterServiceLink = Messages["footer"]["serviceLinks"][number];

/** Hizmet linki: `path` varsa o sayfa, yoksa filtreli portfolyo. */
export function footerServiceHref(link: FooterServiceLink, locale: Locale): string {
  if (link.path) return withLocale(link.path, locale);
  return `${withLocale("/works", locale)}?filter=${link.filter}`;
}
