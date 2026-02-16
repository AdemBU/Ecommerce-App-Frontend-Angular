import { ProductService } from './../../../services/product';
import { ProductModel } from './../../../models/product.model';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ChechInputValid } from '../../../directives/chech-input-valid';

@Component({
  selector: 'app-update',
  imports: [FormsModule, ChechInputValid],
  templateUrl: './update.html',
  styleUrl: './update.css',
})
export class UpdateProduct implements OnInit {

  updateModel: ProductModel = new ProductModel();

  constructor(
    private _activated: ActivatedRoute,
    private _productService: ProductService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this._activated.params.subscribe({
      next: (res: any) => {
        this._productService.getById(res.value, (res) => this.updateModel = res);
      }
    })
  }

  update(): void {
    this._productService.update(this.updateModel, () => this._router.navigateByUrl("/"))
  }

}
