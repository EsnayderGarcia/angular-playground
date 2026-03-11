import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: '', pathMatch: 'full', redirectTo: 'products'
  },
  {
    path: 'products',
    loadChildren: () => import('./cafeshop/products/products.routes').then(r => r.PRODUCT_ROUTES)
  },
  {
    path: 'cart',
    loadComponent: () => import('./cafeshop/cart/cart/cart.component').then(c => c.CartComponent)
  },
  {
    path: 'componente-dinamico',
    loadComponent: () => import('./componente-dinamico/pages/componente-dinamico.component').then(c => c.ComponenteDinamicoComponent)
  }
];
