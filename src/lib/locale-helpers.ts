/**
 * Get a localized field from a database object.
 * Given an object with fields like titleHt, titleFr, titleEn,
 * this returns the value for the given locale with fallback chain:
 * requested locale -> Kreyol -> French -> English -> ""
 *
 * Usage: t(pledge, "title", "ht") => pledge.titleHt
 */
export function t<T extends object>(
  obj: T,
  field: string,
  locale: string
): string {
  const record = obj as Record<string, unknown>;
  const suffix = locale.charAt(0).toUpperCase() + locale.slice(1);
  const val = record[`${field}${suffix}`] as string | null | undefined;
  if (val) return val;

  // Fallback chain: Kreyol -> French -> English
  const fallbacks = ["Ht", "Fr", "En"];
  for (const fb of fallbacks) {
    const fbVal = record[`${field}${fb}`] as string | null | undefined;
    if (fbVal) return fbVal;
  }
  return "";
}
