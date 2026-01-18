import {
  AfterViewChecked,
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DoCheck,
  OnInit,
} from '@angular/core';
import { IOrders } from '../../shared/Models/IOrder';
import { OrderService } from '../order-service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-orders',
  standalone: false,
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Orders implements OnInit, AfterViewInit {
  Orders: IOrders[];
  constructor(
    private orderService: OrderService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.Orders = orders;
        this.cdr.detectChanges();
        console.log(this.Orders);
      },
      error: (err) => console.log(err),
    });
  }
}
