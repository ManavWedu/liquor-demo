import { TestBed } from '@angular/core/testing';
import { AGE_KEY, AgeService } from './age.service';

describe('AgeService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('reads a prior pass from localStorage', () => {
    localStorage.setItem(AGE_KEY, 'true');
    const service = TestBed.inject(AgeService);
    expect(service.verified()).toBe(true);
  });

  it('stores a pass in localStorage after verification', () => {
    const service = TestBed.inject(AgeService);
    const birthDate = `${new Date().getFullYear() - 30}-01-01`;
    expect(service.verify(birthDate)).toBe('verified');
    expect(localStorage.getItem(AGE_KEY)).toBe('true');
    expect(service.verified()).toBe(true);
  });
});