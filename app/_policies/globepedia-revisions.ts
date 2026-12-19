import type { Locale } from "@/app/links";
import { GLOBEPEDIA } from "@/app/links";

// Set the agreed effective date before the account-service policies are published.
export const CURRENT_GLOBEPEDIA_POLICY_DATE: string | null = null;

const AUGUST_2026_EFFECTIVE_DATE = "2026-08-13";

export const GLOBEPEDIA_AUGUST_2026_POLICY = {
  effectiveDate: AUGUST_2026_EFFECTIVE_DATE,
  path: `${GLOBEPEDIA.privacyPath}${AUGUST_2026_EFFECTIVE_DATE}/`,
  koreanOriginalOnly: true,
};

export const GLOBEPEDIA_DECEMBER_2026_POLICY = {
  effectiveDate: "2026-12-05",
  path: `${GLOBEPEDIA.privacyPath}2026-12-05/`,
  koreanOriginalOnly: false,
};

export type GlobepediaPolicyRevision = typeof GLOBEPEDIA_AUGUST_2026_POLICY | typeof GLOBEPEDIA_DECEMBER_2026_POLICY;

export const GLOBEPEDIA_POLICY_ARCHIVE = [GLOBEPEDIA_DECEMBER_2026_POLICY, GLOBEPEDIA_AUGUST_2026_POLICY];

export function formatPolicyDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
