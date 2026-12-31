export const LEGAL_AGE = 21;

/** Age in whole years for a `yyyy-mm-dd` date, or null when it is not a real past date. */
export function ageFromBirthDate(birthDate: string, today: Date): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);

  const parsed = new Date(year, month - 1, day);
  const isRealDate = parsed.getMonth() === month - 1 && parsed.getDate() === day;
  if (!isRealDate || year < 1900 || parsed > today) return null;

  const hadBirthday =
    today.getMonth() > month - 1 || (today.getMonth() === month - 1 && today.getDate() >= day);
  return today.getFullYear() - year - (hadBirthday ? 0 : 1);
}
