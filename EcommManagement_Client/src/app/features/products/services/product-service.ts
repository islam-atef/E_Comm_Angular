import { Injectable } from '@angular/core';
import { ProductApiService } from './product-api-service';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private productApiService: ProductApiService) {}

  getTotalPageCount(totalCount: number, pageSize: number) {
    return Math.ceil(totalCount / pageSize);
  }
}
