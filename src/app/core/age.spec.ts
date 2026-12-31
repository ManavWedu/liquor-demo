import { ageFromBirthDate } from './age';

describe('ageFromBirthDate', () => {
  const today = new Date(2026, 5, 15);

  it.each([
    ['2005-06-14', 21],
    ['2005-06-15', 21],
    ['2005-06-16', 20],
    ['2005-07-01', 20],
    ['2026-06-15', 0],
  ])('gives the age for %s as %i', (birthDate, age) => {
    expect(ageFromBirthDate(birthDate, today)).toBe(age);
  });

  it('counts a leap-day birthday from 1 March in other years', () => {
    expect(ageFromBirthDate('2004-02-29', new Date(2025, 1, 28))).toBe(20);
    expect(ageFromBirthDate('2004-02-29', new Date(2025, 2, 1))).toBe(21);
  });

  it.each(['', 'yesterday', '2001-02-30', '2001-13-01', '1899-12-31', '2026-06-16'])(
    'rejects "%s"',
    (birthDate) => {
      expect(ageFromBirthDate(birthDate, today)).toBeNull();
    },
  );
});
