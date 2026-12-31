import { Injectable, signal } from '@angular/core';
import { LEGAL_AGE, ageFromBirthDate } from './age';
import { readStorage, writeStorage } from './storage';

export const AGE_KEY = 'lanternfish.age-verified';

export type AgeResult = 'verified' | 'underage' | 'invalid';

@Injectable({ providedIn: 'root' })
export class AgeService {
  private readonly verifiedState = signal(readStorage(() => sessionStorage, AGE_KEY) === 'true');
  readonly verified = this.verifiedState.asReadonly();

  /** Only the pass result is saved. The birth date is never stored. */
  verify(birthDate: string): AgeResult {
    const age = ageFromBirthDate(birthDate, new Date());
    if (age === null) return 'invalid';
    if (age < LEGAL_AGE) return 'underage';
    this.verifiedState.set(true);
    writeStorage(() => sessionStorage, AGE_KEY, 'true');
    return 'verified';
  }
}
