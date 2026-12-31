import { Routes } from '@angular/router';
import { ageGuard } from './core/age.guard';

export const routes: Routes = [
  {
    path: 'age-check',
    title: 'Age check | Lanternfish Bottle Shop',
    loadComponent: () => import('./pages/age-check/age-check').then((m) => m.AgeCheck),
  },
  {
    path: '',
    pathMatch: 'full',
    title: 'Lanternfish Bottle Shop',
    canActivate: [ageGuard],
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'products',
    title: 'Shop | Lanternfish Bottle Shop',
    canActivate: [ageGuard],
    loadComponent: () => import('./pages/product-list/product-list').then((m) => m.ProductList),
  },
  {
    path: 'products/:id',
    title: 'Product | Lanternfish Bottle Shop',
    canActivate: [ageGuard],
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetail),
  },
  {
    path: 'cart',
    title: 'Cart | Lanternfish Bottle Shop',
    canActivate: [ageGuard],
    loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart),
  },
  { path: '**', redirectTo: '' },
];
