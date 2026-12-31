import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AgeService } from './age.service';

export const ageGuard: CanActivateFn = (_route, state) =>
  inject(AgeService).verified() ||
  inject(Router).createUrlTree(['/age-check'], { queryParams: { returnUrl: state.url } });
