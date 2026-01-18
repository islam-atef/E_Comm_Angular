import { Component, OnInit } from '@angular/core';
import { PaginationComponent } from '../../../../shared/ui/pagination-component/pagination-component';
import {
  IGetAllResult,
  IProductParams,
} from '../../../../shared/models/IProduct';
import { ProductApiService } from '../../services/product-api-service';
import { ProductService } from '../../services/product-service';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-all-products-component',
  imports: [PaginationComponent, FormsModule, CurrencyPipe],
  templateUrl: './all-products-component.html',
  styleUrl: './all-products-component.css',
})
export class AllProductsComponent implements OnInit {
  constructor(
    private productApiService: ProductApiService,
    private productService: ProductService
  ) {
    this.pageSize = 4;
  }
  ngOnInit(): void {
    this.getAllProducts();
  }

  pageSize: number = 4;
  maxPageSize: number = 6;
  pageNum: number = 1;
  gatResult: IGetAllResult = new Object() as IGetAllResult;
  sortingOptions = [
    { name: 'price', value: 'name' },
    { name: 'Price:max-min', value: 'PriceAce' },
    { name: 'Price:min-max', value: 'PriceDce' },
  ];

  onPageChanged($event: number) {
    this.pageNum = $event;
    console.log(` page changed to ${this.pageNum}`);
    this.getAllProducts();
  }

  getAllProducts() {
    console.log(`the page Number is  ${this.pageNum}`);

    let productParams: IProductParams = new Object() as IProductParams;
    productParams.pageSize = this.pageSize;
    productParams.pageNum = this.pageNum;

    this.productApiService.getAllProducts(productParams).subscribe({
      next: (value) => {
        this.gatResult.products = value.data;
        this.gatResult.totalPageCount = this.productService.getTotalPageCount(
          value.totalCount,
          value.pageSize
        );
      },
    });
    console.log(this.gatResult);
  }

  Search(formValues: any) {
    const name: string = formValues.name;
    const categoryId: number = formValues.categoryId;
    const sorting: string = formValues.sorting;

    let productParams: IProductParams = new Object() as IProductParams;
    productParams.sort = sorting;
    productParams.categoryId = categoryId;
    productParams.search = name;
    productParams.pageSize = this.pageSize;
    productParams.pageNum = 1;

    this.productApiService.getAllProducts(productParams).subscribe({
      next: (value) => {
        this.gatResult.products = value.data;
        this.gatResult.totalPageCount = this.productService.getTotalPageCount(
          value.totalCount,
          value.pageSize
        );
      },
    });
    console.log(this.gatResult);
  }
}
