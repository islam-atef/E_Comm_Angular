import { Component } from '@angular/core';
import { ProductSidebar } from '../ui/product-sidebar/product-sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-product-component',
  imports: [ProductSidebar, RouterOutlet],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {}
