import { Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root',
})
export class Loading {
  RequestCount = 0;
  constructor(private _Service: NgxSpinnerService) {}
  loading() {
    this.RequestCount++;
    this._Service.show(undefined, {
      bdColor: 'rgba(0, 0, 0, 0.8)',
      size: 'medium',
      color: '#fff',
      type: 'ball-atom',
      fullScreen: true,
    });
  }

  hideLoader() {
    this.RequestCount--;
    if (this.RequestCount <= 0) {
      this.RequestCount = 0;
      this._Service.hide();
    }
  }
}
