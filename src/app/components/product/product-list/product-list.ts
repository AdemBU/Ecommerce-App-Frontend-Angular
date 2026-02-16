import { Component } from '@angular/core';
import { ProductModel } from '../../../models/product.model';
import { ProductService } from '../../../services/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  customerName: string = '';
  products: ProductModel[] = [];

  constructor(
    private _productService: ProductService,
  ) { }

  ngOnInit(): void {
    this.getList();
  }

  getList() {
    this._productService.getList((res: any) => this.products = res)
  }

  delete(productId: number) { }

}
