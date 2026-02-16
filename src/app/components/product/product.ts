import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product';
import { ProductModel } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  products: ProductModel[] = [];
  customerName: string = '';

  constructor(
    private _productService: ProductService
  ) { }

  ngOnInit(): void {
    this.getList();
  }

  getList() {
    this._productService.getList((res: any) => this.products = res)
    console.log(this.products)
  }

}
