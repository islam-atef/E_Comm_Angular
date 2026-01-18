import { Component, OnInit } from '@angular/core';
import { IBasketTotalCosts } from '../../Models/IBasketTotalCosts';
import { BasketService } from '../../../basket/basket-services';

@Component({
  selector: 'app-order-total',
  standalone: false,
  templateUrl: './order-total.html',
  styleUrl: './order-total.scss',
})
export class OrderTotal implements OnInit {
  BasketTotalCosts: IBasketTotalCosts;
  constructor(private BasketServices: BasketService) {}
  ngOnInit(): void {
    this.BasketServices.basketTotalCosts$.subscribe({
      next: (value: IBasketTotalCosts) => {
        this.BasketTotalCosts = value;
      },
      error: (err) => {
        console.error('Error setting basket:', err); // Log any errors that occur while setting the basket},
      },
    });
  }
}
