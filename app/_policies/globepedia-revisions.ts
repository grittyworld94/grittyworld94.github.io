import type { Locale } from "@/app/links";
import { GLOBEPEDIA } from "@/app/links";

export const CURRENT_GLOBEPEDIA_POLICY_DATE = "2026-12-05";

export const GLOBEPEDIA_POLICY_ARCHIVE = [
  {
    effectiveDate: "2026-08-13",
    path: `${GLOBEPEDIA.privacyPath}2026-08-13/`,
  },
] as const;

export function formatPolicyDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
