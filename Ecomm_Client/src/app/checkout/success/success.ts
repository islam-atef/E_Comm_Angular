import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-success',
  standalone: false,
  templateUrl: './success.html',
  styleUrl: './success.scss',
})
export class Success implements OnInit {
  constructor(private route: ActivatedRoute) {}
  OrderId: any;
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.OrderId = params['orderId'];
    });
  }
}
