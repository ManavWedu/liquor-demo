import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LEGAL_AGE } from '../../core/age';
import { AgeResult, AgeService } from '../../core/age.service';

@Component({
  selector: 'app-age-check',
  templateUrl: './age-check.html',
  styleUrl: './age-check.scss',
})
export class AgeCheck {
  private readonly age = inject(AgeService);
  private readonly router = inject(Router);

  readonly returnUrl = input<string>();

  protected readonly legalAge = LEGAL_AGE;
  protected readonly result = signal<AgeResult | null>(null);

  protected submit(event: Event, birthDate: string): void {
    event.preventDefault();
    const result = this.age.verify(birthDate);
    this.result.set(result);
    if (result === 'verified') {
      const target = this.returnUrl();
      const isShopPath = target?.startsWith('/') && !target.startsWith('//');
      void this.router.navigateByUrl(isShopPath ? target! : '/', { replaceUrl: true });
    }
  }
}
