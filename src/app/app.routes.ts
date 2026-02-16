import { Routes } from '@angular/router';
import { Product } from './components/product/product';
import { ProductList } from './components/product/product-list/product-list';
import { Add } from './components/product/add/add';
import { UpdateProduct } from './components/product/update/update';

export const routes: Routes = [
  { path: "", component: Product },
  { path: "product-list", component: ProductList },
  { path: "add", component: Add },
  { path: "update/product/:value", component: UpdateProduct },
];
