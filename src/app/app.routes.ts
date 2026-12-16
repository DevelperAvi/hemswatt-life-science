import { Routes } from '@angular/router';
import { PRODUCTS } from './data/hemswatt.data';
import { HomePage } from './pages/home/home.page';
import { ProductPage } from './pages/product/product.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage },
  ...PRODUCTS.map((product) => ({
    path: `products/${product.slug}`,
    component: ProductPage,
    data: { product },
  })),
  { path: '**', redirectTo: '' },
];
