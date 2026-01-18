import { Component, Input } from '@angular/core';
import { IProduct } from '../../shared/Models/IProduct';
import { BasketService } from '../../basket/basket-services';

@Component({
  selector: 'app-shop-item',
  standalone: false,
  templateUrl: './shop-item.html',
  styleUrl: './shop-item.scss',
})
export class ShopItem {
  constructor(private _BasketServices: BasketService) {}
  @Input() Product: IProduct;
  SetBasketValue() {
    this._BasketServices.AddProductToBasket(this.Product, 1);
  }
}
