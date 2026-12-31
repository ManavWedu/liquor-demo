import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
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
  protected readonly age = inject(AgeService);
  protected readonly cart = inject(CartService);
  protected readonly legalAge = LEGAL_AGE;
}
