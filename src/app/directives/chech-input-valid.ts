import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appChechInputValid]',
})
export class ChechInputValid {

  @Input() appChechInputValid: any;
  constructor(private _el: ElementRef<any>) { }

  @HostListener('keyup') keyup() {
    this._el.nativeElement.classList = "";
    if (this.appChechInputValid.validity.valid)
      this._el.nativeElement.classList = "form-control is-valid";
    else
      this._el.nativeElement.classList = "form-control is-invalid";
  }

}
