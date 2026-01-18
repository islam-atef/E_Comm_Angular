import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { IOrder } from '../../shared/Models/IOrder';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../order-service';

@Component({
  selector: 'app-order-item',
  standalone: false,
  templateUrl: './order-item.html',
  styleUrl: './order-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderItem implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private cdr: ChangeDetectorRef
  ) {}

  orderId: number = 0;
  Order: IOrder;

  ngOnInit(): void {
    // Get the order ID from the route parameters
    this.route.queryParams.subscribe((params) => {
      this.orderId = params['orderId'];
      console.log('the order id from the url is ' + this.orderId);
    });
    // Fetch the order details using the order ID
    this.orderService.getOrderById(this.orderId).subscribe({
      next: (order) => {
        this.Order = order as IOrder;
        console.log(this.Order);
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
