import { ResultModel } from './../models/result.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ProductModel } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  api: string = "https://localhost:44339/api/products";

  constructor(
    private _http: HttpClient,
    private _toastr: ToastrService
  ) { }

  getList(callback: (res: ProductModel[]) => void) {
    let newApi = this.api + "/getall"
    this._http.get<ProductModel[]>(newApi).subscribe({
      next: (res) => { callback(res) }
    })
  }

  add(model: ProductModel, callBack: () => void) {
    let newApi = this.api + "/add"
    this._http.post<ResultModel>(newApi, model).subscribe({
      next: (res) => {
        this._toastr.success(res.message)
        callBack();
      }
    })
  }

  update(model: ProductModel, callBack: () => void) {
    let newApi = this.api + "/update"
    this._http.post<ResultModel>(newApi, model).subscribe({
      next: (res) => {
        this._toastr.success(res.message)
        callBack();
      }
    })
  }

  getById(id: number, callBack: (res: ProductModel) => void) {
    let newApi = this.api + "/getById?id"
    this._http.get<ProductModel>(newApi + "=" + id).subscribe({
      next: (res) => { callBack(res) }
    })
  }

  delete(productId: number, callBack: () => void) {
    this._http.delete<ResultModel>(this.api + "/delete?Id=" + productId).subscribe({
      next: (res) => {
        this._toastr.info(res.message)
        callBack();
      },
    })
  }

}
