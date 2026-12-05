import type { Locale } from "@/app/links";
import { GLOBEPEDIA } from "@/app/links";

export const CURRENT_GLOBEPEDIA_POLICY_DATE = "2026-12-05";

const AUGUST_2026_EFFECTIVE_DATE = "2026-08-13";

export const GLOBEPEDIA_AUGUST_2026_POLICY = {
  effectiveDate: AUGUST_2026_EFFECTIVE_DATE,
  path: `${GLOBEPEDIA.privacyPath}${AUGUST_2026_EFFECTIVE_DATE}/`,
};

export const GLOBEPEDIA_POLICY_ARCHIVE = [GLOBEPEDIA_AUGUST_2026_POLICY];

export function formatPolicyDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
