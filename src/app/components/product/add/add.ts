import { ChechInputValid } from './../../../directives/chech-input-valid';
import { ProductService } from './../../../services/product';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-add',
  imports: [FormsModule, ChechInputValid],
  templateUrl: './add.html',
  styleUrl: './add.css',
})
export class Add implements OnInit {

  constructor(
    private _productService: ProductService
  ) { }

  ngOnInit(): void {

  }

  add(addForm: NgForm) {
    this._productService.add(addForm.value, () => addForm.reset());
  }

}
