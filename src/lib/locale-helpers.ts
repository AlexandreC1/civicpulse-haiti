/**
 * Get a localized field from a database object.
 * Given an object with fields like titleHt, titleFr, titleEn,
 * this returns the value for the given locale, falling back to English.
 *
 * Usage: t(pledge, "title", "ht") => pledge.titleHt
 */
export function t<T extends Record<string, unknown>>(
  obj: T,
  field: string,
  locale: string
): string {
  const suffix = locale.charAt(0).toUpperCase() + locale.slice(1);
  const key = `${field}${suffix}`;
  return (obj[key] as string) ?? (obj[`${field}En`] as string) ?? "";
}
