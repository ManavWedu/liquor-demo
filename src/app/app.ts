import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LEGAL_AGE } from './core/age';
import { AgeService } from './core/age.service';
import { CartService } from './core/cart.service';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);
  protected readonly age = inject(AgeService);
  protected readonly cart = inject(CartService);
  protected readonly legalAge = LEGAL_AGE;

  protected submitSearch(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    const q = input.value.trim();
    void this.router.navigate(['/products'], { queryParams: q ? { q } : {} });
  }
}
