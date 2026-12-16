import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart.component').then((m) => m.CartComponent),
  },
  {
    path: 'mi-cuenta',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/profile/profile.component').then((m) => m.ProfileComponent),
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/checkout/checkout.component').then((m) => m.CheckoutComponent),
  },
  {
    path: 'mis-pedidos',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/orders/orders.component').then((m) => m.OrdersComponent),
  },
  {
    path: 'pedido/:numero',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/orders/order-detail.component').then((m) => m.OrderDetailComponent),
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./features/product-detail/product-detail.component').then(
        (m) => m.ProductDetailComponent,
      ),
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/products/products.component').then(
        (m) => m.ProductsComponent,
      ),
  },
  {
    path: 'catalog',
    redirectTo: 'search',
  },
  {
    path: 'catalogo',
    redirectTo: 'search',
  },
  {
    path: 'productos',
    redirectTo: 'search',
  },
  {
    path: 'supermercado',
    loadComponent: () =>
      import('./features/store-home/store-home.component').then(
        (m) => m.StoreHomeComponent,
      ),
    data: { title: 'Home del Supermercado', store: 'supermercado' },
  },
  {
    path: 'electro-y-hogar',
    loadComponent: () =>
      import('./features/store-home/store-home.component').then(
        (m) => m.StoreHomeComponent,
      ),
    data: { title: 'Home de Electro y Hogar', store: 'electrohogar' },
  },
  {
    path: ':slug/p',
    loadComponent: () =>
      import('./features/product-detail/product-detail.component').then(
        (m) => m.ProductDetailComponent,
      ),
  },
  {
    path: ':category/:subcategory',
    loadComponent: () =>
      import('./features/products/products.component').then(
        (m) => m.ProductsComponent,
      ),
  },
  {
    path: ':category',
    loadComponent: () =>
      import('./features/products/products.component').then(
        (m) => m.ProductsComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

